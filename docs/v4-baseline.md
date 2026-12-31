# v4 baseline (before build pack v4.1)

Recorded 31 December 2026, on branch `main` at commit `cb2c26c` (tag `before-v4`).
A full archive of the project (source, assets, config; excluding `node_modules` and `.next`) is stored outside the working folder as `nirmaan-before-v4-2026-12-31.tar.gz`.

This file is the starting point for Phases 1–7. It lists every route, every file in `public/`, every dependency, and every third-party request the pages made.

## Git

| Item | Value |
|---|---|
| Branch at baseline | `main` |
| Commit | `cb2c26c` Apply five suggested changes: real inquiry/newsletter lead capture, mascot questions saved to Notes, hide plans and partners, homepage facts, site icon |
| Previous commit | `4249c60` Initial commit: Nirmaan x Lesson2Play learning platform |
| Tag | `before-v4` |

## Routes (from `src/app`)

| Route | File |
|---|---|
| `/` | `src/app/page.tsx` |
| `/activities` | `src/app/activities/page.tsx` |
| `/auth/login` | `src/app/auth/login/page.tsx` |
| `/auth/signup` | `src/app/auth/signup/page.tsx` |
| `/builder` | `src/app/builder/page.tsx` |
| `/builder/play` | `src/app/builder/play/page.tsx` |
| `/cards` | `src/app/cards/page.tsx` |
| `/collab` | `src/app/collab/page.tsx` |
| `/compare/[slug]` | `src/app/compare/[slug]/page.tsx` (live page: `/compare/phet-alternative`) |
| `/dashboard` | `src/app/dashboard/page.tsx` |
| `/demo/[template]` | `src/app/demo/[template]/page.tsx` |
| `/diy` | `src/app/diy/page.tsx` |
| `/diy/[slug]` | `src/app/diy/[slug]/page.tsx` |
| `/game/[slug]` | `src/app/game/[slug]/page.tsx` |
| `/games` | `src/app/games/page.tsx` |
| `/heroes` | `src/app/heroes/page.tsx` |
| `/journaling` | `src/app/journaling/page.tsx` |
| `/learning` | `src/app/learning/page.tsx` |
| `/learning-games` | `src/app/learning-games/page.tsx` |
| `/learning-games/[slug]` | `src/app/learning-games/[slug]/page.tsx` |
| `/newsletter` | `src/app/newsletter/page.tsx` |
| `/notes` | `src/app/notes/page.tsx` |
| `/partners` | `src/app/partners/page.tsx` (feature flag `partnerProgramme: false`; menu item hidden) |
| `/play/[slug]` | `src/app/play/[slug]/page.tsx` |
| `/playbooks` | `src/app/playbooks/page.tsx` |
| `/playbooks/[slug]` | `src/app/playbooks/[slug]/page.tsx` |
| `/privacy` | `src/app/privacy/page.tsx` |
| `/rewards` | `src/app/rewards/page.tsx` |
| `/services` | `src/app/services/page.tsx` |
| `/services/[slug]` | `src/app/services/[slug]/page.tsx` |
| `/settings` | `src/app/settings/page.tsx` |
| `/sports` | `src/app/sports/page.tsx` |
| `/storybook` | `src/app/storybook/page.tsx` |
| `/terms` | `src/app/terms/page.tsx` |
| `/api/inquiry` | `src/app/api/inquiry/route.ts` (POST lead capture) |
| `/api/newsletter` | `src/app/api/newsletter/route.ts` (POST lead capture) |

Not present at baseline (404): `/family-time`, `/stories`, `/weekly-challenge`, `/healthy-habits`, `/friends-circle`, `/planner`, `/parent-account`, `/sitemap.xml`, `/contact`.

## Files in `public/`

| File | Size | Notes |
|---|---|---|
| `public/images/hero-nirmaan-world.jpg` | 506 KB | Origin unconfirmed |
| `public/images/dest-playbooks-library.jpg` | 473 KB | Origin unconfirmed; Playbooks area |
| `public/images/dest-games-labs.jpg` | 550 KB | Origin unconfirmed; Games & Labs area |
| `public/images/dest-builder-robopup.jpg` | 497 KB | RoboPup character |
| `public/images/adventure-safari-world.jpg` | 651 KB | Origin unconfirmed; safari / Storybook |
| `public/images/stage-kindergarten-routine.jpg` | 468 KB | Origin unconfirmed |

No fonts, sounds, videos or icon sets were stored in `public/`. The site icon is `src/app/icon.svg`.

## Dependencies (`package.json`)

Runtime: `next` ^16.5.3, `react` ^19.3.1, `react-dom` ^19.3.1, `three` ^0.188.0, `@types/three` ^0.188.0, `lucide-react` ^1.94.0, `clsx` ^2.1.1.

Dev: `tailwindcss` ^4.3.5, `@tailwindcss/postcss` ^4.3.5, `typescript` ^6.0.2, `@types/node`, `@types/react`.

Fonts loaded from Google Fonts via `next/font`: Plus Jakarta Sans, Lora.

## Third-party requests

On a local run of the baseline, pages did not call analytics, ads or trackers. Observed:

- Google Fonts files served through Next.js font optimisation (Plus Jakarta Sans, Lora).
- Browser speech synthesis for read-aloud (local, not a network request).
- Web Audio API tones in `src/lib/sfx.ts` (local).
- Lead capture: `POST /api/inquiry` and `POST /api/newsletter` forward to `INQUIRY_WEBHOOK_URL` when that environment variable is set (Google Sheet web app; see `docs/inquiry-google-sheet.gs`).
- Local storage key: `nirmaan_lesson2play_state_v1`.
- Next.js telemetry notice in the dev server log (framework default).

No Cloudflare, Hostinger or other hosting settings were changed for this baseline.

## Before screenshots

Saved in `docs/v4-before/`:

- Home, desktop and mobile: `home-desktop.png`, `home-mobile.png`, `home-desktop-full.png`, `home-mobile-full.png`
- `/playbooks`, `/games`, `/builder`, `/dashboard`, `/auth/login`, desktop and mobile

The home screenshots include the menu and footer of the baseline site.

## Backend kept for later phases

- `src/lib/leads.ts`
- `src/app/api/inquiry/route.ts`
- `src/app/api/newsletter/route.ts`
- `docs/inquiry-google-sheet.gs`
