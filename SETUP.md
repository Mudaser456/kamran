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

## Content & Data

- All site content (hero, services, projects, stats, FAQ, etc.) is editable
  from the Admin panel or directly in `lib/default-content.ts`.
- Content edits made in the Admin panel are stored in a `data/` folder
  (created automatically at runtime). In production, set the `DATA_DIR`
  environment variable to a persistent path (e.g. `/var/lib/everestecom/data`).
- Image uploads are served from the same data directory
  (`/api/uploads/<filename>`).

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
