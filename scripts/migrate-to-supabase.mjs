import { createClient } from "@supabase/supabase-js";
import nextEnv from "@next/env";
import { createHash } from "node:crypto";
import { cp, mkdir, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

nextEnv.loadEnvConfig(process.cwd());
const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY;
if (!url || !key) throw new Error("Set SUPABASE_URL and SUPABASE_SECRET_KEY in the server environment.");
const dataDir = path.resolve(process.env.DATA_DIR || path.join(process.cwd(), "data"));
const contentFile = path.join(dataDir, "content.json");
const uploadsDir = path.join(dataDir, "uploads");
const force = process.argv.includes("--force");
const bucket = "portfolio-media";
const supabase = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
const hash = (buffer) => createHash("sha256").update(buffer).digest("hex");
const canonical = (value) => Array.isArray(value)
  ? `[${value.map(canonical).join(",")}]`
  : value && typeof value === "object"
    ? `{${Object.keys(value).sort().map((k) => `${JSON.stringify(k)}:${canonical(value[k])}`).join(",")}}`
    : JSON.stringify(value);
const mime = { png:"image/png", jpg:"image/jpeg", jpeg:"image/jpeg", webp:"image/webp", gif:"image/gif", avif:"image/avif", mp4:"video/mp4", webm:"video/webm" };

async function backupSources() {
  const stamp = new Date().toISOString().replaceAll(":", "-");
  const backup = path.join(dataDir, "supabase-backups", stamp);
  await mkdir(backup, { recursive: true });
  for (const name of ["content.json", "admin.json", "uploads"]) {
    try { await cp(path.join(dataDir, name), path.join(backup, name), { recursive: true, errorOnExist: true }); }
    catch (error) { if (error.code !== "ENOENT") throw error; }
  }
  return backup;
}

async function listFiles(dir) {
  const result = [];
  try {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isSymbolicLink()) throw new Error(`Refusing to follow symlink: ${full}`);
      if (entry.isDirectory()) result.push(...await listFiles(full));
      else if (entry.isFile()) result.push(full);
    }
  } catch (error) { if (error.code !== "ENOENT") throw error; }
  return result;
}

const existing = await supabase.from("site_content").select("id,content").eq("id", "default").maybeSingle();
if (existing.error) throw new Error(`Cannot inspect site_content row: ${existing.error.message}`);
if (existing.data && !force) throw new Error("site_content/default already exists. Nothing changed; use --force only if replacing that row is intended.");

const backup = await backupSources();
console.log(`Local source backup: ${backup}`);
let content;
try { content = JSON.parse(await readFile(contentFile, "utf8")); }
catch (error) { if (error.code !== "ENOENT") throw error; throw new Error(`Missing ${contentFile}; refusing to import defaults implicitly.`); }

const pathsByName = new Map();
const files = await listFiles(uploadsDir);
const availableNames = new Set(files
  .filter((full) => mime[path.extname(full).slice(1).toLowerCase()])
  .map((full) => path.basename(full)));
const missingReferences = new Set();
function findMissingUploadReferences(value) {
  if (typeof value === "string") {
    const match = value.match(/^\/api\/uploads\/([^/?#]+)$/);
    if (match && !availableNames.has(decodeURIComponent(match[1]))) missingReferences.add(match[1]);
  } else if (Array.isArray(value)) value.forEach(findMissingUploadReferences);
  else if (value && typeof value === "object") Object.values(value).forEach(findMissingUploadReferences);
}
findMissingUploadReferences(content);
if (missingReferences.size) {
  throw new Error(`Referenced local upload(s) are missing from ${uploadsDir}: ${[...missingReferences].join(", ")}. No cloud data was changed.`);
}
let migratedFiles = 0;
for (const full of files) {
  const name = path.relative(uploadsDir, full).split(path.sep).join("/");
  const ext = path.extname(name).slice(1).toLowerCase();
  if (!mime[ext]) { console.log(`Skipped unsupported file: ${name}`); continue; }
  const bytes = await readFile(full);
  const found = await supabase.storage.from(bucket).download(name);
  if (!found.error && found.data) {
    const remoteHash = hash(Buffer.from(await found.data.arrayBuffer()));
    if (remoteHash !== hash(bytes)) throw new Error(`Storage path collision with different bytes: ${name}`);
  } else {
    const uploaded = await supabase.storage.from(bucket).upload(name, bytes, { contentType: mime[ext], cacheControl: "3600", upsert: false });
    if (uploaded.error) throw new Error(`Upload failed for ${name}: ${uploaded.error.message}`);
  }
  const { data } = supabase.storage.from(bucket).getPublicUrl(name);
  pathsByName.set(path.basename(name), data.publicUrl);
  migratedFiles++;
  console.log(`Verified media: ${name}`);
}

function rewriteMedia(value) {
  if (typeof value === "string") {
    const match = value.match(/^\/api\/uploads\/([^/?#]+)$/);
    return match ? (pathsByName.get(decodeURIComponent(match[1])) || value) : value;
  }
  if (Array.isArray(value)) return value.map(rewriteMedia);
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, rewriteMedia(v)]));
  return value;
}

const migratedContent = rewriteMedia(content);
const saved = await supabase.from("site_content").upsert({ id: "default", content: migratedContent, updated_at: new Date().toISOString() }, { onConflict: "id" });
if (saved.error) throw new Error(`Content import failed: ${saved.error.message}`);

const checked = await supabase.from("site_content").select("content").eq("id", "default").single();
if (checked.error || canonical(checked.data.content) !== canonical(migratedContent)) {
  throw new Error(`Content verification failed${checked.error ? `: ${checked.error.message}` : ""}`);
}
console.log(`Verified content row and ${migratedFiles} supported upload(s). Local files were retained.`);
console.log("Migration completed. Review the report and backups before removing any local data.");
