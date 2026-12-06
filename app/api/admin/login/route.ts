import { NextRequest, NextResponse } from "next/server";
import {
  createSessionToken,
  clearLoginAttempts,
  getPasswordHash,
  hashPassword,
  loginRateLimited,
  verifyPassword,
  SESSION_COOKIE,
} from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const key = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  try { if (await loginRateLimited(key)) return NextResponse.json({ error: "Too many attempts. Try again later." }, { status: 429 }); }
  catch { return NextResponse.json({ error: "Authentication temporarily unavailable" }, { status: 503 }); }
  let password = "";
  try {
    const body = (await req.json()) as { password?: unknown };
    if (typeof body.password === "string") password = body.password;
  } catch {
    /* fallthrough */
  }
  if (!password) {
    return NextResponse.json({ error: "Password required" }, { status: 400 });
  }

  let hash: string;
  try { hash = await getPasswordHash(); } catch { return NextResponse.json({ error: "Admin authentication is not configured" }, { status: 503 }); }
  if (!verifyPassword(password, hash)) {
    return NextResponse.json({ error: "Incorrect password" }, { status: 401 });
  }
  try { await clearLoginAttempts(key); } catch { return NextResponse.json({ error: "Authentication temporarily unavailable" }, { status: 503 }); }
  if (!hash.startsWith("scrypt:")) {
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
