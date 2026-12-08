import { NextRequest, NextResponse } from "next/server";
import { readBoundedJson } from "@/lib/request-body";
import {
  hashPassword,
  isValidToken,
  revokeAllSessions,
  SESSION_COOKIE,
  getPasswordHash,
  setPasswordHash,
  verifyPassword,
  passwordChangeAllowed,
  passwordChangeRateLimited,
  rateLimitKeyFromRequest,
} from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  if (!(await isValidToken(req.cookies.get(SESSION_COOKIE)?.value)) || !passwordChangeAllowed(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const key = rateLimitKeyFromRequest(req);
  try { if (await passwordChangeRateLimited(key)) return NextResponse.json({ error: "Too many attempts. Try again later." }, { status: 429 }); }
  catch { return NextResponse.json({ error: "Security service temporarily unavailable" }, { status: 503 }); }
  try {
    const parsed = await readBoundedJson(req, 16 * 1024);
    if (!parsed.ok) return NextResponse.json({ error: parsed.reason === "too_large" ? "Request too large" : "Invalid request" }, { status: parsed.reason === "too_large" ? 413 : 400 });
    const body = parsed.value as { current?: string; next?: string };
    if (!body || typeof body !== "object") return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    const current = typeof body.current === "string" ? body.current : "";
    const next = typeof body.next === "string" ? body.next : "";

    if (next.length < 16) {
      return NextResponse.json(
        { error: "New password must be at least 16 characters" },
        { status: 400 },
      );
    }
    if (current.length > 1024 || next.length > 1024) {
      return NextResponse.json({ error: "Password too long" }, { status: 400 });
    }

    const hash = await getPasswordHash();
    if (!verifyPassword(current, hash)) {
      return NextResponse.json(
        { error: "Current password is incorrect" },
        { status: 401 },
      );
    }

    // Revoke first so a Redis outage never leaves old sessions alive after
    // the new password has already been stored.
    await revokeAllSessions();
    await setPasswordHash(hashPassword(next));
    const res = NextResponse.json({ ok: true });
    res.cookies.delete(SESSION_COOKIE);
    return res;
  } catch {
    return NextResponse.json({ error: "Password change temporarily unavailable" }, { status: 503 });
  }
}
