import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { mkdtemp, readFile, rm, stat } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const cases = [];
let setup, cleanup, perTestSetup;
const test = (name, fn) => cases.push([name, fn]);
const before = (fn) => { setup = fn; };
const beforeEach = (fn) => { perTestSetup = fn; };
const after = (fn) => { cleanup = fn; };

const PASSWORD = "Local-Test-Only-Password-947!";
const NEW_PASSWORD = "Local-Test-Rotated-Password-836!";
let dataDir, redisServer, redisUrl, appA, appB, portA, portB, redisAvailable = true;
let redisNow = Date.now();
const kv = new Map();
const zsets = new Map();
const expiries = new Map();

function redisCommand(parts) {
  const [cmd, key, ...args] = parts;
  const k = decodeURIComponent(key || "");
  if (cmd === "SET") { kv.set(k, decodeURIComponent(args[0])); if (args.includes("EX")) expiries.set(k, redisNow + Number(args[args.indexOf("EX") + 1]) * 1000); return "OK"; }
  if (cmd === "GET") { if (expiries.get(k) <= redisNow) { kv.delete(k); return null; } return kv.get(k) ?? null; }
  if (cmd === "DEL") { let n = 0; for (const item of [key, ...args]) { const name = decodeURIComponent(item); if (kv.delete(name)) n++; const z = zsets.delete(name); if (z) n++; } return n; }
  if (cmd === "INCR") { const n = Number(kv.get(k) || 0) + 1; kv.set(k, String(n)); return n; }
  if (cmd === "EXPIRE") { expiries.set(k, redisNow + Number(args[0]) * 1000); return 1; }
  if (cmd === "ZADD") { const z = zsets.get(k) || new Map(); z.set(decodeURIComponent(args[1]), Number(args[0])); zsets.set(k, z); return 1; }
  if (cmd === "ZREM") return zsets.get(k)?.delete(decodeURIComponent(args[0])) ? 1 : 0;
  if (cmd === "ZREMRANGEBYSCORE") { const z = zsets.get(k) || new Map(); for (const [member, score] of z) if (score <= Number(args[1])) z.delete(member); return 0; }
  if (cmd === "ZRANGE") return [...(zsets.get(k) || new Map()).keys()];
  throw new Error(`Unsupported mock Redis command: ${cmd}`);
}

async function freePort(exclude = new Set()) {
  let port;
  do {
    const s = createServer(); await new Promise((resolve) => s.listen(0, "127.0.0.1", resolve));
    port = s.address().port; await new Promise((resolve) => s.close(resolve));
  } while (exclude.has(port));
  return port;
}
function startApp(port, mode = "development", redisConfigured = true) {
  const env = { ...process.env, NODE_ENV: mode, DATA_DIR: dataDir, ADMIN_PASSWORD: PASSWORD,
    UPSTASH_REDIS_REST_URL: redisUrl, UPSTASH_REDIS_REST_TOKEN: "test-only-token",
    SUPABASE_URL: "", SUPABASE_SECRET_KEY: "",
    NEXT_TELEMETRY_DISABLED: "1", PORT: String(port), HOSTNAME: "127.0.0.1" };
  if (!redisConfigured) { delete env.UPSTASH_REDIS_REST_URL; delete env.UPSTASH_REDIS_REST_TOKEN; }
  return spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(port)], { cwd: process.cwd(), env, stdio: "ignore" });
}
async function waitFor(url, proc) {
  for (let i = 0; i < 100; i++) {
    if (proc.exitCode !== null) throw new Error(`Test application exited with ${proc.exitCode}`);
    try { const res = await fetch(url); if (res.status < 500) return; } catch { /* starting */ }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error("Timed out waiting for isolated application");
}
async function restartA() {
  appA.kill("SIGTERM"); await new Promise((resolve) => appA.once("exit", resolve));
  appA = startApp(portA); await waitFor(`http://127.0.0.1:${portA}/api/content`, appA);
}
const urlA = (p) => `http://localhost:${portA}${p}`;
const urlB = (p) => `http://localhost:${portB}${p}`;
const originA = () => new URL(urlA("/")).origin;
async function login(url, password = PASSWORD) {
  const res = await fetch(`${url}/api/admin/login`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ password }) });
  return { res, cookie: res.headers.get("set-cookie")?.split(";")[0] };
}
function resetRedis() { kv.clear(); zsets.clear(); expiries.clear(); redisNow = Date.now(); redisAvailable = true; }

before(async () => {
  dataDir = await mkdtemp(path.join(os.tmpdir(), "everest-security-test-"));
  redisServer = createServer((req, res) => {
    if (req.url === "/__health") { res.writeHead(200).end("ok"); return; }
    if (req.url?.startsWith("/__advance/")) { redisNow += Number(req.url.split("/").pop()) * 1000; res.writeHead(200).end("ok"); return; }
    if (req.url === "/__reset") { resetRedis(); res.writeHead(200).end("ok"); return; }
    if (!redisAvailable) { res.writeHead(503).end(JSON.stringify({ error: "test Redis offline" })); return; }
    const parts = (req.url || "").split("/").slice(1);
    try { const result = redisCommand(parts); res.writeHead(200, { "content-type": "application/json" }).end(JSON.stringify({ result })); }
    catch { process.stderr.write(`Mock Redis rejected command ${parts[0]}\n`); res.writeHead(400).end(JSON.stringify({ error: "unsupported command" })); }
  });
  await new Promise((resolve) => redisServer.listen(0, "127.0.0.1", resolve));
  redisUrl = `http://127.0.0.1:${redisServer.address().port}`;
  portA = await freePort(); portB = await freePort(new Set([portA]));
  appA = startApp(portA, "production"); await waitFor(urlA("/"), appA);
  appB = startApp(portB, "production"); await waitFor(urlB("/"), appB);
});

beforeEach(async () => {
  await rm(dataDir, { recursive: true, force: true });
  const { mkdir } = await import("node:fs/promises");
  await mkdir(dataDir, { recursive: true });
});

after(async () => {
  for (const p of [appA, appB]) if (p && p.exitCode === null) p.kill("SIGTERM");
  if (redisServer) await new Promise((resolve) => redisServer.close(resolve));
  if (dataDir) await rm(dataDir, { recursive: true, force: true });
});

test("valid login provisions scrypt hash without plaintext password", async () => {
  resetRedis();
  const { res, cookie } = await login(urlA(""));
  assert.equal(res.status, 200); assert.ok(cookie);
  const stored = JSON.parse(await readFile(path.join(dataDir, "admin.json"), "utf8"));
  assert.match(stored.passwordHash, /^scrypt\$32768\$8\$1\$/);
  assert.equal(JSON.stringify(stored).includes(PASSWORD), false);
});

test("incorrect and missing login credentials are rejected", async () => {
  resetRedis();
  assert.equal((await login(urlA(""), "wrong-password-long")).res.status, 401);
  const missing = await fetch(urlA("/api/admin/login"), { method: "POST", headers: { "content-type": "application/json" }, body: "{}" });
  assert.equal(missing.status, 400);
});

test("oversized login JSON is rejected before parsing", async () => {
  resetRedis();
  const res = await fetch(urlA("/api/admin/login"), { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ password: "x".repeat(20 * 1024) }) });
  assert.equal(res.status, 413);
});

test("protected content API rejects anonymous requests and accepts a valid session", async () => {
  resetRedis();
  assert.equal((await fetch(urlA("/api/content"))).status, 401);
  const { cookie } = await login(urlA(""));
  assert.equal((await fetch(urlA("/api/content"), { headers: { cookie } })).status, 200);
});

test("session is shared across app instances and survives an app restart", async () => {
  resetRedis(); const { cookie } = await login(urlA(""));
  assert.equal((await fetch(`${urlB("/api/content")}`, { headers: { cookie } })).status, 200);
  await restartA();
  assert.equal((await fetch(`${urlA("/api/content")}`, { headers: { cookie } })).status, 200);
});

test("password change requires session, same origin, current password, and revokes all sessions", async () => {
  resetRedis();
  const anonymous = await fetch(urlA("/api/admin/password"), { method: "POST", headers: { "content-type": "application/json", origin: originA() }, body: JSON.stringify({ current: PASSWORD, next: NEW_PASSWORD }) });
  assert.equal(anonymous.status, 401);
  const first = await login(urlA("")); const second = await login(urlB(""));
  const noOrigin = await fetch(urlA("/api/admin/password"), { method: "POST", headers: { "content-type": "application/json", cookie: first.cookie }, body: JSON.stringify({ current: PASSWORD, next: NEW_PASSWORD }) });
  assert.equal(noOrigin.status, 401);
  const wrongCurrent = await fetch(urlA("/api/admin/password"), { method: "POST", headers: { "content-type": "application/json", cookie: first.cookie, origin: originA() }, body: JSON.stringify({ current: "incorrect-password", next: NEW_PASSWORD }) });
  assert.equal(wrongCurrent.status, 401);
  const short = await fetch(urlA("/api/admin/password"), { method: "POST", headers: { "content-type": "application/json", cookie: first.cookie, origin: originA() }, body: JSON.stringify({ current: PASSWORD, next: "too-short" }) });
  assert.equal(short.status, 400);
  const changed = await fetch(urlA("/api/admin/password"), { method: "POST", headers: { "content-type": "application/json", cookie: first.cookie, origin: originA() }, body: JSON.stringify({ current: PASSWORD, next: NEW_PASSWORD }) });
  assert.equal(changed.status, 200);
  assert.equal((await fetch(urlB("/api/content"), { headers: { cookie: second.cookie } })).status, 401);
  assert.equal((await login(urlA(""), NEW_PASSWORD)).res.status, 200);
});

test("Redis-backed login rate limit is shared across app instances", async () => {
  resetRedis();
  for (let i = 0; i < 5; i++) assert.equal((await login(urlA(""), "bad-password-test")).res.status, 401);
  for (let i = 0; i < 3; i++) assert.equal((await login(urlB(""), "bad-password-test")).res.status, 401);
  assert.equal((await login(urlB(""), "bad-password-test")).res.status, 429);
});

test("session expires according to Redis TTL", async () => {
  resetRedis(); const { cookie } = await login(urlA(""));
  await fetch(`${redisUrl}/__advance/28801`);
  assert.equal((await fetch(urlA("/api/content"), { headers: { cookie } })).status, 401);
});

test("logout revokes session server-side", async () => {
  resetRedis(); const { cookie } = await login(urlA(""));
  const out = await fetch(urlA("/api/admin/logout"), { method: "POST", headers: { cookie } });
  assert.equal(out.status, 200);
  assert.equal((await fetch(urlA("/api/content"), { headers: { cookie } })).status, 401);
});

test("uploads reject anonymous users, bad types and mismatched signatures; valid upload is isolated", async () => {
  resetRedis();
  const form = () => { const f = new FormData(); f.append("file", new Blob([Buffer.from([137,80,78,71,13,10,26,10])]), "../../safe.png"); return f; };
  assert.equal((await fetch(urlA("/api/uploads"), { method: "POST", headers: { origin: originA() }, body: form() })).status, 401);
  const { cookie } = await login(urlA(""));
  const badExt = new FormData(); badExt.append("file", new Blob(["hello"]), "bad.exe");
  assert.equal((await fetch(urlA("/api/uploads"), { method: "POST", headers: { cookie, origin: originA() }, body: badExt })).status, 400);
  const mismatch = new FormData(); mismatch.append("file", new Blob(["not a png"]), "mismatch.png");
  assert.equal((await fetch(urlA("/api/uploads"), { method: "POST", headers: { cookie, origin: originA() }, body: mismatch })).status, 400);
  const uploaded = await fetch(urlA("/api/uploads"), { method: "POST", headers: { cookie, origin: originA() }, body: form() });
  assert.equal(uploaded.status, 200);
  const { url } = await uploaded.json(); assert.match(url, /^\/api\/uploads\/\d+-safe\.png$/);
  assert.equal((await stat(path.join(dataDir, "uploads", path.basename(url)))).isFile(), true);
});

test("oversized upload is rejected", async () => {
  resetRedis(); const { cookie } = await login(urlA(""));
  const f = new FormData(); f.append("file", new Blob([new Uint8Array(8 * 1024 * 1024 + 1)]), "large.png");
  const res = await fetch(urlA("/api/uploads"), { method: "POST", headers: { cookie, origin: originA() }, body: f });
  assert.equal(res.status, 400);
});

test("oversized request body is rejected before multipart parsing", async () => {
  resetRedis(); const { cookie } = await login(urlA(""));
  const res = await fetch(urlA("/api/uploads"), { method: "POST", headers: { cookie, origin: originA(), "content-type": "application/octet-stream" }, body: new Uint8Array(33 * 1024 * 1024 + 1) });
  assert.equal(res.status, 413);
});

test("security headers are present and CSP excludes unsafe-eval", async () => {
  const res = await fetch(urlA("/"));
  assert.match(res.headers.get("content-security-policy") || "", /frame-ancestors 'none'/);
  assert.doesNotMatch(res.headers.get("content-security-policy") || "", /unsafe-eval/);
  assert.match(res.headers.get("content-security-policy") || "", /unsafe-inline/);
  assert.equal(res.headers.get("x-content-type-options"), "nosniff");
  assert.equal(res.headers.get("x-frame-options"), "DENY");
  assert.match(res.headers.get("strict-transport-security") || "", /max-age=31536000/);
  assert.equal(res.headers.get("referrer-policy"), "strict-origin-when-cross-origin");
  assert.match(res.headers.get("permissions-policy") || "", /camera=\(\)/);
});

test("Redis outage makes login fail closed", async () => {
  resetRedis(); redisAvailable = false;
  const res = await fetch(urlA("/api/admin/login"), { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ password: PASSWORD }) });
  assert.equal(res.status, 503);
  redisAvailable = true;
});

test("production login fails closed when Redis configuration is missing", async () => {
  const port = await freePort(new Set([portA, portB]));
  const app = startApp(port, "production", false);
  try {
    await waitFor(`http://localhost:${port}/`, app);
    const res = await fetch(`http://localhost:${port}/api/admin/login`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ password: PASSWORD }) });
    assert.equal(res.status, 503);
  } finally {
    await new Promise((resolve) => { app.once("exit", resolve); app.kill("SIGTERM"); });
  }
});

try {
  await setup?.();
  let failures = 0;
  for (const [name, fn] of cases) {
    try { await perTestSetup?.(); await fn(); process.stdout.write(`PASS ${name}\n`); }
    catch (error) { failures++; process.stderr.write(`FAIL ${name}: ${error?.message || error}\n`); }
  }
  process.stdout.write(`Security tests: ${cases.length - failures} passed, ${failures} failed\n`);
  if (failures) process.exitCode = 1;
} catch (error) {
  process.stderr.write(`Security test setup failed: ${error?.message || error}\n`);
  process.exitCode = 1;
} finally {
  await cleanup?.();
}
