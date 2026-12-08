import fs from "fs/promises";
import path from "path";
import { DEFAULT_CONTENT } from "./default-content";
import type { SiteContent } from "./content-types";
import { getDataDir } from "./storage";
import { getSupabaseAdmin, isSupabaseConfigured } from "./supabase-admin";

const CONTENT_FILE = "content.json";

function contentPath(): string {
  return path.join(getDataDir(), CONTENT_FILE);
}

/* Merge unknown payloads with defaults so a malformed save can never break
 * the public site. Missing top-level sections fall back to defaults. */
export function sanitizeContent(raw: unknown): SiteContent {
  const out: Record<string, unknown> = { ...DEFAULT_CONTENT };
  if (raw && typeof raw === "object") {
    for (const key of Object.keys(DEFAULT_CONTENT)) {
      const v = (raw as Record<string, unknown>)[key];
      if (v !== undefined && v !== null) out[key] = v;
    }
  }
  return out as unknown as SiteContent;
}

export async function getContent(): Promise<SiteContent> {
  if (isSupabaseConfigured()) {
    const { data, error } = await getSupabaseAdmin()
      .from("site_content")
      .select("content")
      .eq("id", "default")
      .maybeSingle();
    if (error) throw new Error(`Supabase content read failed: ${error.message}`);
    if (data?.content) return sanitizeContent(data.content);
    // First Supabase-backed run seeds the table once with the legacy document,
    // when present, or defaults. Errors are surfaced instead of silently losing edits.
    let initial: SiteContent = DEFAULT_CONTENT;
    try { initial = sanitizeContent(JSON.parse(await fs.readFile(contentPath(), "utf8"))); }
    catch { /* no local seed available */ }
    await saveSupabaseContent(initial);
    return initial;
  }
  try {
    const raw = await fs.readFile(contentPath(), "utf8");
    return sanitizeContent(JSON.parse(raw));
  } catch {
    // First run: seed the store with defaults.
    try {
      await saveContent(DEFAULT_CONTENT);
    } catch {
      /* read-only fs (e.g. prerender): defaults are still returned */
    }
    return DEFAULT_CONTENT;
  }
}

export async function saveContent(content: SiteContent): Promise<void> {
  if (isSupabaseConfigured()) return saveSupabaseContent(content);
  const dir = getDataDir();
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(
    contentPath(),
    JSON.stringify(sanitizeContent(content), null, 2),
    "utf8",
  );
}

async function saveSupabaseContent(content: SiteContent): Promise<void> {
  const { error } = await getSupabaseAdmin().from("site_content").upsert({
    id: "default",
    content: sanitizeContent(content),
    updated_at: new Date().toISOString(),
  }, { onConflict: "id" });
  if (error) throw new Error(`Supabase content save failed: ${error.message}`);
}
