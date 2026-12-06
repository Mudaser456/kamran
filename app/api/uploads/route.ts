import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { isValidToken, SESSION_COOKIE } from "@/lib/auth";
import { getDataDir } from "@/lib/storage";

export const dynamic = "force-dynamic";

const IMG_EXT = ["png", "jpg", "jpeg", "webp", "gif", "avif"];
const VID_EXT = ["mp4", "webm"];
const ALLOWED_EXT = [...IMG_EXT, ...VID_EXT];
const MAX_IMG_BYTES = 8 * 1024 * 1024; // 8 MB
const MAX_VID_BYTES = 32 * 1024 * 1024; // 32 MB

function uploadsDir(): string {
  return path.join(getDataDir(), "uploads");
}

export async function POST(req: NextRequest) {
  if (!(await isValidToken(req.cookies.get(SESSION_COOKIE)?.value)) || req.headers.get("origin") !== new URL(req.url).origin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const form = await req.formData();
    const file = form.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }
    const original = file.name || "upload";
    const ext = path.extname(original).replace(".", "").toLowerCase();
    if (!ALLOWED_EXT.includes(ext)) {
      return NextResponse.json(
        { error: `Unsupported type .${ext} (use png/jpg/webp/gif/avif/mp4/webm)` },
        { status: 400 },
      );
    }

    const isVideo = VID_EXT.includes(ext);
    if (file.size > (isVideo ? MAX_VID_BYTES : MAX_IMG_BYTES)) {
      return NextResponse.json(
        {
          error: `File too large (max ${isVideo ? "32 MB for videos" : "8 MB for images"})`,
        },
        { status: 400 },
      );
    }

    // Safe, unique filename: timestamp + sanitized base name
    const base = path
      .basename(original, path.extname(original))
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40) || "image";
    const name = `${Date.now()}-${base}.${ext}`;

    const buffer = Buffer.from(await file.arrayBuffer());
    if (!validFile(buffer, ext)) return NextResponse.json({ error: "File content does not match its extension" }, { status: 400 });
    await fs.mkdir(uploadsDir(), { recursive: true });
    await fs.writeFile(path.join(uploadsDir(), name), buffer, { flag: "wx", mode: 0o600 });

    return NextResponse.json({ ok: true, url: `/api/uploads/${name}` });
  } catch {
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}

function validFile(b: Buffer, ext: string): boolean {
  if (ext === "png") return b.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10]));
  if (ext === "jpg" || ext === "jpeg") return b[0] === 0xff && b[1] === 0xd8 && b[b.length - 2] === 0xff && b[b.length - 1] === 0xd9;
  if (ext === "gif") return ["GIF87a", "GIF89a"].includes(b.subarray(0, 6).toString());
  if (ext === "webp") return b.subarray(0, 4).toString() === "RIFF" && b.subarray(8, 12).toString() === "WEBP";
  if (ext === "avif") return b.subarray(4, 12).toString().includes("ftypavif");
  if (ext === "mp4") return b.subarray(4, 8).toString() === "ftyp";
  if (ext === "webm") return b.subarray(0, 4).equals(Buffer.from([0x1a,0x45,0xdf,0xa3]));
  return false;
}
