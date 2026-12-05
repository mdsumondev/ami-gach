# Ami Gach (আমি গাছ) — Plant a Tree, Grow a World

A gamified tree plantation and environmental impact platform for Bangladesh. Users plant real trees, grow a digital garden, earn XP and badges, adopt trees, join community forests, and track verified environmental impact.

> **Architecture note (Vercel-compatible):** the spec's separate Express backend is implemented as Next.js 14 App Router API routes under `src/app/api/*` — the same REST surface (`{ success, message, data }`), Mongoose models, JWT in HTTP-only cookies, and role-based access — so the whole app deploys as **one Vercel project** from this repo. No separate backend deployment is needed.

## Tech stack

- **Frontend:** Next.js 14 (App Router), TypeScript, Tailwind CSS, shadcn/ui-style components, Lucide icons, Framer Motion, Recharts, Leaflet + OpenStreetMap
- **Backend:** Next.js API routes (REST), Mongoose, Zod validation, bcrypt, JWT (HTTP-only cookies)
- **Database:** MongoDB Atlas (Mongoose). **Demo mode:** with no `MONGODB_URI` set, the app runs on clearly-marked in-memory demo seed data so every page and flow works without a database.

## Quick start

```bash
npm install
cp .env.example .env.local   # fill in MONGODB_URI + JWT_SECRET for live data
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
```

Demo logins (demo mode only, password `demo1234`):
- `rahima@amigach.demo` (user), `tanvir@amigach.demo` (user), `nusrat@amigach.demo` (moderator), `admin@amigach.demo` (admin)

## Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `MONGODB_URI` | For live data | MongoDB Atlas connection string. Empty = demo mode. |
| `JWT_SECRET` | Production | Long random secret for auth cookies. |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Optional | Google OAuth (not wired in MVP — placeholder). |
| `CLOUDINARY_CLOUD_NAME` / `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET` | Optional | Image uploads; without them, paste an image URL + local preview. |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Bootstrap only | First admin account (see below). |
| `NEXT_PUBLIC_APP_URL` | Optional | Public base URL. |

## Database setup

1. Create a free cluster in [MongoDB Atlas](https://www.mongodb.com/atlas), a database user, and allow your IP (or `0.0.0.0/0` for Vercel).
2. Set `MONGODB_URI` in `.env.local` (local) and in Vercel → Project → Settings → Environment Variables (production).
3. Seed demo data: `MONGODB_URI="..." npm run seed`
4. Bootstrap admin: `ADMIN_EMAIL="you@example.com" ADMIN_PASSWORD="a-strong-password" MONGODB_URI="..." npm run bootstrap-admin`

Collections (Mongoose models in `src/lib/models.ts`): User, UserProfile, TreeSpecies, Tree, TreeUpdate, TreeAdoption, VirtualGarden, VirtualTree, XPTransaction, Achievement, UserAchievement, Mission, UserMission, CommunityForest, ForestMembership, Story, Comment, Report, Notification, ContactMessage, VerificationHistory, PlatformSetting.

## API

All responses are `{ success, message, data }`. Auth uses an HTTP-only cookie (`ami-gach-token`).

| Group | Endpoints |
|---|---|
| Auth | `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`, `POST /api/auth/forgot-password`, `POST /api/auth/reset-password` |
| Trees | `GET /api/trees` (filters: search, species, division, district, upazila, verification, stage, sort, page), `GET /api/trees/:id`, `POST /api/trees`, `PATCH /api/trees/:id`, `DELETE /api/trees/:id`, `POST /api/trees/:id/updates` |
| Adoption | `GET /api/adoptions` (admin), `POST /api/adoptions`, `GET /api/adoptions/my`, `PATCH /api/adoptions/:id/cancel` |
| Garden | `GET /api/garden/me`, `GET /api/garden/trees` |
| Missions | `GET /api/missions`, `GET /api/missions/my`, `POST /api/missions/:id/join` |
| Achievements | `GET /api/achievements`, `GET /api/achievements/my` |
| Forests | `GET /api/forests`, `POST /api/forests`, `GET /api/forests/:id`, `POST /api/forests/:id/join` |
| Stories | `GET /api/stories`, `POST /api/stories`, `GET /api/stories/:id` |
| Other | `GET /api/leaderboard`, `GET /api/stats`, `GET /api/species`, `POST /api/contact`, `GET /api/notifications`, `POST /api/notifications/:id/read`, `GET|PATCH /api/users/me`, `GET /api/users/:id` |
| Admin | `GET /api/admin/analytics`, `GET /api/admin/users`, `PATCH /api/admin/users/:id` (role change / suspend), `PATCH /api/admin/trees/:id/verify`, `GET /api/admin/verifications`, `GET|PATCH /api/admin/adoptions[/:id]`, `GET|POST /api/admin/missions`, `PATCH /api/admin/settings/xp-rules`, `PATCH /api/admin/stories/:id/moderate` |

### Gamification

- XP: first verified tree **100**, verified care update **10**, survival milestone **50**, mission **30** (defaults in `src/lib/gamification.ts`, overridable via `PlatformSetting` key `xpRules`).
- Levels 1–6: Seed Starter → Green Beginner → Nature Friend → Tree Guardian → Forest Builder → Earth Protector.
- Anti-abuse: XP is awarded server-side only, with an `XPTransaction` ledger, idempotency keys, and a 6-hour cooldown per update type per tree. Only **verified** trees count toward public impact and the leaderboard.

## Pages

Public: `/` (live impact from DB), `/about`, `/trees`, `/trees/[id]`, `/adopt`, `/community`, `/leaderboard`, `/stories`, `/challenges`, `/contact`. Auth: `/register`, `/login`, `/forgot-password`, `/reset-password`. Dashboard: `/dashboard` (overview, garden, trees, add tree, missions, achievements, profile/notifications). Admin: `/admin` (overview, users, tree verification, adoptions, forests, missions, stories, reports, settings).

## Deployment (Vercel)

1. Push this repo to GitHub (`ami-gach`).
2. In Vercel: **Add New → Project → Import** the repo. Framework: Next.js. Root directory: repo root. Build command: `npm run build`.
3. Add environment variables (`MONGODB_URI`, `JWT_SECRET`, optional Cloudinary/Google).
4. Deploy. Verify `/api/stats` responds, then log in and test a tree submission + admin verification.

## Image uploads

Images are stored as URLs only — never binary in MongoDB. With `CLOUDINARY_*` set, use Cloudinary's upload API (see `docs` note in `src/app/dashboard/trees/new/page.tsx`); without it, the add-tree form accepts an image URL with a local file preview. Profile/story/forest covers follow the same pattern.

## Testing

- `npm run build` — TypeScript + production build (must pass before deploy).
- Manual checklist: register → login → add tree (pending) → admin verify (approved, +100 XP, notification) → care update (+10 XP, 6h cooldown) → adopt a tree → join mission + forest → leaderboard reflects only verified trees → mobile widths 320/375/768/1024/1440.

## Project structure

```
ami-gach/
  src/app/            # App Router pages + API routes (app/api/*)
  src/components/     # Navbar, Footer, Logo, TreeCard, GardenTree, TreeMap, ui, forms
  src/lib/            # db, models (22 Mongoose models), demo seed, store (demo fallback),
                      # auth (JWT cookies), gamification, validators, data layer, api-helpers
  scripts/            # seed.ts, bootstrap-admin.ts
  .env.example        # placeholders only — never real credentials
```

## What still needs you

- A MongoDB Atlas URI for live data (demo mode works without it).
- GitHub + Vercel connection to push and deploy (no tokens are stored in this repo).

## Known gaps (not built in this MVP)

Documented, not silently missing — left out deliberately for a follow-up phase:

4. **Reports list** — the `Report` model and `GET /api/admin/verifications` exist, but `/admin/reports` has no working reports list UI yet.
5. **Verification-history UI** — verification decisions are recorded (`VerificationHistory`, `GET /api/admin/verifications`), but there is no per-tree history view in the admin panel yet.
6. **Moderator UI** — moderators can moderate stories via `PATCH /api/admin/stories/:id/moderate`, but there is no separate moderator dashboard; moderation currently happens from the admin stories page.
