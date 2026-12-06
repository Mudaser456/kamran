import { NextRequest, NextResponse } from "next/server";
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
} from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  if (!(await isValidToken(req.cookies.get(SESSION_COOKIE)?.value)) || !passwordChangeAllowed(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const key = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  try { if (await passwordChangeRateLimited(key)) return NextResponse.json({ error: "Too many attempts. Try again later." }, { status: 429 }); }
  catch { return NextResponse.json({ error: "Security service temporarily unavailable" }, { status: 503 }); }
  try {
    const body = (await req.json()) as {
      current?: string;
      next?: string;
    };
    const current = typeof body.current === "string" ? body.current : "";
    const next = typeof body.next === "string" ? body.next : "";

    if (next.length < 16) {
      return NextResponse.json(
        { error: "New password must be at least 16 characters" },
        { status: 400 },
      );
    }

    const hash = await getPasswordHash();
    if (!verifyPassword(current, hash)) {
      return NextResponse.json(
        { error: "Current password is incorrect" },
        { status: 401 },
      );
    }

    await setPasswordHash(hashPassword(next));
    await revokeAllSessions();
    const res = NextResponse.json({ ok: true });
    res.cookies.delete(SESSION_COOKIE);
    return res;
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
