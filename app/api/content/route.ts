import { NextRequest, NextResponse } from "next/server";
import { getContent, saveContent, sanitizeContent } from "@/lib/content";
import { isValidToken, SESSION_COOKIE } from "@/lib/auth";
import { readBoundedJson } from "@/lib/request-body";

export const dynamic = "force-dynamic";

async function authed(req: NextRequest): Promise<boolean> {
  return isValidToken(req.cookies.get(SESSION_COOKIE)?.value);
}

export async function GET(req: NextRequest) {
  if (!(await authed(req))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const content = await getContent();
  return NextResponse.json(content);
}

export async function PUT(req: NextRequest) {
  if (!(await authed(req)) || !sameOrigin(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const parsed = await readBoundedJson(req, 2 * 1024 * 1024);
    if (!parsed.ok) return NextResponse.json({ error: parsed.reason === "too_large" ? "Request too large" : "Invalid payload" }, { status: parsed.reason === "too_large" ? 413 : 400 });
    const clean = sanitizeContent(parsed.value);
    await saveContent(clean);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
}

function sameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  return !!origin && origin === new URL(req.url).origin;
}
