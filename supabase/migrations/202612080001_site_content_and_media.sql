-- Portfolio document storage. The application uses the server-only secret key;
-- RLS still prevents direct browser writes via anon/authenticated credentials.
create table if not exists public.site_content (
  id text primary key,
  content jsonb not null,
  updated_at timestamptz not null default now(),
  updated_by text
);

alter table public.site_content enable row level security;
grant select on public.site_content to anon, authenticated;
drop policy if exists "Public can read portfolio content" on public.site_content;
create policy "Public can read portfolio content"
  on public.site_content for select to anon, authenticated using (id = 'default');
-- No insert/update/delete policy is intentionally created for browser roles.

-- Public reads are required because portfolio pages are public. All writes are
-- performed by the admin API after its existing session and origin checks.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio-media',
  'portfolio-media',
  true,
  33554432,
  array['image/png','image/jpeg','image/webp','image/gif','image/avif','video/mp4','video/webm']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public can read portfolio media" on storage.objects;
create policy "Public can read portfolio media"
  on storage.objects for select to anon, authenticated
  using (bucket_id = 'portfolio-media');
-- No browser insert/update/delete policies are created. The server secret key
-- bypasses RLS, so API handlers must retain admin session validation.
