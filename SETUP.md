# EverestEcom Portfolio — Local Setup Guide

## Requirements

- Node.js 20+ (recommended 20.x or 22.x)
- npm (comes with Node.js)

## 1. Install dependencies

```bash
cd everestecom
npm install
```

## 2. Run the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## 3. Production build (optional)

```bash
npm run build
npm start
```

## Local security integration tests

Run `npm run build -- --webpack` before `npm run test:security`. The security
suite starts two local production-mode app instances with generated test-only
credentials, a temporary `DATA_DIR`, and a local Redis REST emulator. It does
not read production environment files or connect to a configured Upstash
service, and removes its temporary test data when finished.

## Admin Panel

- URL: http://localhost:3000/admin
- There is no built-in/default password. On the first login, configure `ADMIN_PASSWORD` in the server environment; it must be a unique password of at least 16 characters. The first successful login hashes it with scrypt and stores only the hash in `DATA_DIR/admin.json`.
- Never put `ADMIN_PASSWORD` in client code or commit an env file. If an old `admin.json` contains a legacy SHA-256 hash from an earlier version, it is intentionally rejected; remove that file only after backing it up, configure a new strong `ADMIN_PASSWORD`, and re-provision.
- Admin password changes require an authenticated session, the current password, and at least 16 characters for the new password. Changing the password revokes every admin session.
- Sessions are HttpOnly, SameSite=Lax cookies and expire after 8 hours. Logout revokes the current session server-side.
- Login and password-change limits are shared through Upstash Redis REST. Configure `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` on every production instance. Production authentication fails closed without Redis. Development can use process-local temporary storage only.

### Reset a forgotten local admin password

Run `node scripts/reset-admin-password.mjs --server-stopped` directly in an
interactive terminal (do not redirect output). It writes a fresh scrypt hash
to `DATA_DIR/admin.json`, invalidates Redis sessions when Redis is configured,
and displays a newly generated password once. With local process-only sessions,
stop the dev server first so its in-memory sessions are discarded. The script
does not save the plaintext password. Sign in at `/admin`; there is no username.
Change the password after signing in. Keep the command and this note, never the
generated password.

## Content & Data

- All site content (hero, services, projects, stats, FAQ, etc.) is editable
  from the Admin panel or directly in `lib/default-content.ts`.
- Content edits made in the Admin panel are stored in a `data/` folder
  (created automatically at runtime). In production, set the `DATA_DIR`
  environment variable to a persistent path (e.g. `/var/lib/everestecom/data`).
- Image uploads are served from the same data directory
  (`/api/uploads/<filename>`).

## Supabase persistence (optional until configured)

The app uses Supabase PostgreSQL and Storage when both server-only variables
`SUPABASE_URL` and `SUPABASE_SECRET_KEY` are configured. Until then, existing
file-based content and uploads continue to work. Keep the secret key out of
client code and committed environment files.

1. In Supabase SQL Editor, run
   `supabase/migrations/202612080001_site_content_and_media.sql`. It creates
   the `site_content` JSONB table, enables RLS, allows public reads only, and
   creates the public-read `portfolio-media` bucket with the accepted MIME
   types and 32 MB maximum object size. Browser writes are denied; writes use
   the server API after existing admin session and origin checks.
2. Configure `SUPABASE_URL` and `SUPABASE_SECRET_KEY` as private server
   environment variables. Preserve `ADMIN_PASSWORD` and both Upstash Redis
   variables; Supabase does not replace admin authentication or session storage.
3. Back up `DATA_DIR` before migration. Run `npm run migrate:supabase` to copy
   `content.json` and `uploads/` to Supabase and verify the imported row and
   object bytes. The script creates a timestamped backup under
   `DATA_DIR/supabase-backups/` and does not delete local files. It refuses to
   replace an existing content row unless `-- --force` is passed.
4. Review the script output, Supabase row, and bucket objects before removing
   any local copies. Legacy `/api/uploads/<filename>` URLs remain served from
   local storage first, then Supabase, so keep `DATA_DIR` available for rollback
   until all old media references have been migrated and verified.

The migration command requires the SQL migration to have been applied and the
bucket to exist. Supabase project creation, credentials, SQL execution, and
deployment environment configuration must be completed in the Supabase and
hosting dashboards; the local project cannot perform those steps by itself.

## Project structure

```
app/            Next.js App Router pages (home, admin, api routes)
components/     UI components (Navbar, sections, shared animated components)
lib/            Content types, default content, storage helpers
public/images/  Static images (logo, hero, case studies, founder)
```

## Tech stack

- Next.js 16 (App Router, Turbopack)
- React 19 + TypeScript
- Tailwind CSS v4
- Framer Motion 15

## Deploying elsewhere

The site is a standard Next.js app. The easiest options:

1. **Vercel** — push the folder to a GitHub repo and import it at vercel.com.
   Set `ADMIN_PASSWORD`, `UPSTASH_REDIS_REST_URL`, and
   `UPSTASH_REDIS_REST_TOKEN` as private server environment variables. The
   file-based `DATA_DIR` must also use durable shared storage for the admin
   password hash, content, and uploads. Redis stores sessions and throttling
   state; uploaded files/content require a persistent volume or object store.
2. **VPS / Node server** — `npm run build && npm start` behind Nginx or Caddy,
   with `DATA_DIR` pointing to a writable folder.
