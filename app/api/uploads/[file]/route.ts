import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { getDataDir } from "@/lib/storage";

export const dynamic = "force-dynamic";

const MIME: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  gif: "image/gif",
  avif: "image/avif",
  mp4: "video/mp4",
  webm: "video/webm",
};

export async function GET(
  req: NextRequest,
  ctx: { params: Promise<{ file: string }> },
) {
  const { file } = await ctx.params;

  // Strict name check: no traversal, no hidden files
  if (!/^[A-Za-z0-9._-]+$/.test(file) || file.includes("..")) {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }

  const ext = path.extname(file).replace(".", "").toLowerCase();
  const type = MIME[ext];
  if (!type) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  try {
    const filePath = path.join(getDataDir(), "uploads", file);
    const stat = await fs.stat(filePath);
    const range = req.headers.get("range");
    const headers = {
      "Content-Type": type,
      "Accept-Ranges": "bytes",
      "Cache-Control": "public, max-age=3600",
    };
    if (range && type.startsWith("video/")) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(range);
      if (!match) return new NextResponse(null, { status: 416, headers: { ...headers, "Content-Range": `bytes */${stat.size}` } });
      const start = match[1] ? Number(match[1]) : 0;
      const end = Math.min(match[2] ? Number(match[2]) : stat.size - 1, stat.size - 1);
      if (start > end || start >= stat.size) return new NextResponse(null, { status: 416, headers: { ...headers, "Content-Range": `bytes */${stat.size}` } });
      const handle = await fs.open(filePath, "r");
      const chunk = Buffer.alloc(end - start + 1);
      await handle.read(chunk, 0, chunk.length, start);
      await handle.close();
      return new NextResponse(new Uint8Array(chunk), { status: 206, headers: { ...headers, "Content-Length": String(chunk.length), "Content-Range": `bytes ${start}-${end}/${stat.size}` } });
    }
    const data = await fs.readFile(filePath);
    return new NextResponse(new Uint8Array(data), { headers: { ...headers, "Content-Length": String(data.length) } });
  } catch {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}
