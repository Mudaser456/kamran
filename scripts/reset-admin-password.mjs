import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import nextEnv from "@next/env";

nextEnv.loadEnvConfig(process.cwd());

if (!process.stdout.isTTY) {
  throw new Error("Run this script directly in an interactive terminal; password output must not be redirected or logged.");
}

const dataDir = process.env.DATA_DIR || path.join(process.cwd(), "data");
const adminFile = path.join(dataDir, "admin.json");
const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;
const serverStopped = process.argv.includes("--server-stopped");

if (Boolean(redisUrl) !== Boolean(redisToken)) {
  throw new Error("Both Upstash Redis environment variables must be configured together.");
}
if (!redisUrl && !serverStopped) {
  throw new Error("This local setup uses process-local sessions. Stop the dev server, then rerun with --server-stopped to clear those sessions by process restart.");
}

async function redis(...args) {
  const endpoint = `${redisUrl.replace(/\/$/, "")}/${args.map((value) => encodeURIComponent(String(value))).join("/")}`;
  const response = await fetch(endpoint, {
    headers: { Authorization: `Bearer ${redisToken}` },
    cache: "no-store",
  });
  if (!response.ok) throw new Error("Could not revoke existing admin sessions in Redis; password was not changed.");
  const payload = await response.json();
  if (payload.error) throw new Error("Could not revoke existing admin sessions in Redis; password was not changed.");
  return payload.result;
}

if (redisUrl) {
  await redis("ZREMRANGEBYSCORE", "everest:sessions", "-inf", Date.now());
  const tokens = await redis("ZRANGE", "everest:sessions", 0, -1);
  if (Array.isArray(tokens) && tokens.length) {
    await redis("DEL", ...tokens.map((token) => `everest:session:${token}`));
  }
  await redis("DEL", "everest:sessions");
}

const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*_-+";
const password = Array.from({ length: 32 }, () => alphabet[crypto.randomInt(alphabet.length)]).join("");
const salt = crypto.randomBytes(16);
const derived = crypto.scryptSync(password, salt, 64, {
  N: 32768,
  r: 8,
  p: 1,
  maxmem: 64 * 1024 * 1024,
});
const passwordHash = `scrypt$32768$8$1$${salt.toString("hex")}$${derived.toString("hex")}`;

await fs.mkdir(dataDir, { recursive: true, mode: 0o700 });
const temporary = `${adminFile}.${crypto.randomBytes(8).toString("hex")}.tmp`;
await fs.writeFile(temporary, JSON.stringify({ passwordHash }), { flag: "wx", mode: 0o600 });
await fs.rename(temporary, adminFile);

process.stdout.write(`Admin password reset complete.\nLogin: http://localhost:3000/admin\nUsername: none; this app uses password-only login.\nNew password (shown once): ${password}\nChange it after login in the admin password controls.\n`);
