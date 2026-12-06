/* URL-safe slug helpers shared by the case-study grid and detail pages. */

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Resolve the URL segment for a project. Falls back to the title so legacy
 *  content saved before the `slug` field existed still resolves correctly. */
export function projectSlug(p: { slug?: string; title: string }): string {
  return slugify(p.slug && p.slug.trim() ? p.slug : p.title);
}

/** Safe array access for content that may predate a schema extension. */
export function asArray<T>(v: unknown): T[] {
  return Array.isArray(v) ? (v as T[]) : [];
}
