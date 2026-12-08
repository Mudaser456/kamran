import { NextRequest, NextResponse } from "next/server";
import { readBoundedJson } from "@/lib/request-body";
import {
  createSessionToken,
  clearLoginAttempts,
  getPasswordHash,
  hashPassword,
  loginRateLimited,
  rateLimitKeyFromRequest,
  verifyPassword,
  SESSION_COOKIE,
} from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const key = rateLimitKeyFromRequest(req);
  try { if (await loginRateLimited(key)) return NextResponse.json({ error: "Too many attempts. Try again later." }, { status: 429 }); }
  catch { return NextResponse.json({ error: "Authentication temporarily unavailable" }, { status: 503 }); }
  const parsed = await readBoundedJson(req, 16 * 1024);
  if (!parsed.ok) return NextResponse.json({ error: parsed.reason === "too_large" ? "Request too large" : "Invalid request" }, { status: parsed.reason === "too_large" ? 413 : 400 });
  const body = parsed.value as { password?: unknown };
  const password = body && typeof body === "object" && typeof body.password === "string" ? body.password : "";
  if (!password) {
    return NextResponse.json({ error: "Password required" }, { status: 400 });
  }
  if (password.length > 1024) return NextResponse.json({ error: "Password too long" }, { status: 400 });

  let hash: string;
  try { hash = await getPasswordHash(); } catch { return NextResponse.json({ error: "Admin authentication is not configured" }, { status: 503 }); }
  if (!verifyPassword(password, hash)) {
    return NextResponse.json({ error: "Incorrect password" }, { status: 401 });
  }
  try { await clearLoginAttempts(key); } catch { return NextResponse.json({ error: "Authentication temporarily unavailable" }, { status: 503 }); }
  if (!hash.startsWith("scrypt$")) {
    const { setPasswordHash } = await import("@/lib/auth");
    await setPasswordHash(hashPassword(password));
  }

  let token: string;
  try { token = await createSessionToken(); } catch { return NextResponse.json({ error: "Authentication temporarily unavailable" }, { status: 503 }); }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8,
    secure: process.env.NODE_ENV === "production",
  });
  return res;
}
