# Malami Desk

Next.js, React, Three.js and GSAP. Needs Node 24 or newer.

    npm install
    npm run dev        # http://localhost:3000

For the live server: `npm run build`, then `npm start`.

## Settings
Copy `.env.example` to `.env.local` and fill it in. `/admin` (supporter list download) stays off until `ADMIN_KEY` is set.

## Put it online (Vercel + Turso, both have free plans)
Vercel wipes files written on its servers, so supporters are kept in a Turso database.

1. On https://turso.tech create a database. Copy its URL (`libsql://...`) and create a read and write token.
2. On https://vercel.com choose Add New > Project and import `kobopointng/malamidesk`.
3. Add these Environment Variables before pressing Deploy: `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN`, `ADMIN_KEY` (12 characters or more), `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_PUBLISHED_BY`, `NEXT_PUBLIC_CONTACT`.
4. Press Deploy. The table is created by itself on the first visit.

Until the database is set, the site works but registration says it is not available. Changing a variable needs a new deploy.
This repository is public: never commit `.env.local`, keys or the `data` folder (`.gitignore` already leaves them out).

On your own server instead: leave the Turso lines empty and point `DATA_DIR` at a permanent disk.

## Where to change things
- `lib/data.ts`: election date, priorities, timeline (Meet Malami page), record, sources
- `lib/flyer.ts`: flyer designs and messages
- `components/RopeStage.tsx`: the hanging cards
- `public/img`: portrait, ADC logo, link-preview picture
