import crypto from "crypto";
import fs from "fs/promises";
import path from "path";
import { isIP } from "node:net";
import { getDataDir } from "./storage";

const ADMIN_FILE = "admin.json";
export const SESSION_COOKIE = "ev_admin";
const SESSION_TTL = 8 * 60 * 60;
const devSessions = new Map<string, number>();
const devLimits = new Map<string, { count: number; until: number }>();

function adminPath() { return path.join(getDataDir(), ADMIN_FILE); }
function redisConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) {
    if (process.env.NODE_ENV === "production") throw new Error("Shared Redis session and rate-limit storage is required in production.");
    return null;
  }
  return { url: url.replace(/\/$/, ""), token };
}
async function redis<T>(...args: (string | number)[]): Promise<T> {
  const config = redisConfig();
  if (!config) throw new Error("Redis is not configured");
  const response = await fetch(`${config.url}/${args.map((v) => encodeURIComponent(String(v))).join("/")}`, { headers: { Authorization: `Bearer ${config.token}` }, cache: "no-store" });
  if (!response.ok) throw new Error("Shared security store unavailable");
  const payload = await response.json() as { result?: T; error?: string };
  if (payload.error) throw new Error("Shared security store unavailable");
  return payload.result as T;
}
export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16);
  const result = crypto.scryptSync(password, salt, 64, { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 });
  return `scrypt$32768$8$1$${salt.toString("hex")}$${result.toString("hex")}`;
}
export function verifyPassword(password: string, encoded: string): boolean {
  const parts = encoded.split("$");
  if (parts.length !== 6 || parts[0] !== "scrypt" || parts[1] !== "32768" || parts[2] !== "8" || parts[3] !== "1" || !/^[a-f\d]{32}$/i.test(parts[4]) || !/^[a-f\d]{128}$/i.test(parts[5])) return false;
  const actual = crypto.scryptSync(password, Buffer.from(parts[4], "hex"), 64, { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 });
  const expected = Buffer.from(parts[5], "hex");
  return crypto.timingSafeEqual(actual, expected);
}
export async function getPasswordHash(): Promise<string> {
  try {
    const parsed = JSON.parse(await fs.readFile(adminPath(), "utf8")) as { passwordHash?: string };
    if (parsed.passwordHash) return parsed.passwordHash;
  } catch { /* provision below */ }
  const initial = process.env.ADMIN_PASSWORD;
  if (!initial || initial.length < 16) throw new Error("Configure a unique ADMIN_PASSWORD with at least 16 characters before admin login.");
  const hash = hashPassword(initial);
  await setPasswordHash(hash);
  return hash;
}
export async function setPasswordHash(hash: string): Promise<void> {
  const dir = getDataDir(); await fs.mkdir(dir, { recursive: true, mode: 0o700 });
  const tmp = `${adminPath()}.${crypto.randomBytes(8).toString("hex")}.tmp`;
  await fs.writeFile(tmp, JSON.stringify({ passwordHash: hash }), { mode: 0o600 }); await fs.rename(tmp, adminPath());
}
export async function createSessionToken(): Promise<string> {
  const token = crypto.randomBytes(32).toString("hex");
  if (redisConfig()) { await redis("SET", `everest:session:${token}`, "1", "EX", SESSION_TTL); await redis("ZADD", "everest:sessions", Date.now() + SESSION_TTL * 1000, token); await redis("EXPIRE", "everest:sessions", SESSION_TTL + 60); }
  else devSessions.set(token, Date.now() + SESSION_TTL * 1000);
  return token;
}
export async function isValidToken(token?: string | null): Promise<boolean> {
  if (!token || !/^[a-f\d]{64}$/.test(token)) return false;
  if (redisConfig()) return (await redis<string | null>("GET", `everest:session:${token}`)) === "1";
  const expires = devSessions.get(token); if (!expires || expires <= Date.now()) { devSessions.delete(token); return false; } return true;
}
export async function dropSession(token?: string | null): Promise<void> { if (!token) return; if (redisConfig()) { await redis("DEL", `everest:session:${token}`); await redis("ZREM", "everest:sessions", token); } else devSessions.delete(token); }
export async function revokeAllSessions(): Promise<void> {
  if (redisConfig()) { const expired = Date.now(); await redis("ZREMRANGEBYSCORE", "everest:sessions", "-inf", expired); const tokens = await redis<string[]>("ZRANGE", "everest:sessions", 0, -1); if (tokens.length) await redis("DEL", ...tokens.map((t) => `everest:session:${t}`)); await redis("DEL", "everest:sessions"); }
  else devSessions.clear();
}
export async function loginRateLimited(key: string): Promise<boolean> {
  if (redisConfig()) { const n = Number(await redis<number>("INCR", `everest:limit:login:${key}`)); if (n === 1) await redis("EXPIRE", `everest:limit:login:${key}`, 900); return n > 8; }
  const now = Date.now(), entry = devLimits.get(key); if (!entry || entry.until < now) { devLimits.set(key, { count: 1, until: now + 900000 }); return false; } return ++entry.count > 8;
}
export async function passwordChangeRateLimited(key: string): Promise<boolean> {
  if (redisConfig()) { const n = Number(await redis<number>("INCR", `everest:limit:password:${key}`)); if (n === 1) await redis("EXPIRE", `everest:limit:password:${key}`, 900); return n > 5; }
  return loginRateLimited(`password:${key}`);
}
export async function clearLoginAttempts(key: string): Promise<void> { if (redisConfig()) await redis("DEL", `everest:limit:login:${key}`); else devLimits.delete(key); }
export function passwordChangeAllowed(req: Request): boolean { const origin = req.headers.get("origin"); return !!origin && origin === new URL(req.url).origin; }

/** Prefer the single client-IP header set by the trusted ingress. If absent,
 * use the nearest valid forwarded hop; ingress must overwrite these headers. */
export function rateLimitKeyFromRequest(req: Request): string {
  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp && realIp.length <= 64 && isIP(realIp)) return realIp;
  const forwarded = req.headers.get("x-forwarded-for")?.split(",").map((part) => part.trim()) ?? [];
  const nearestValidIp = forwarded.reverse().find((part) => part.length <= 64 && isIP(part));
  return nearestValidIp || "unknown";
}
