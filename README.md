# WHOA Ambassadors

A brand ambassador program for [WHOA](https://www.wearewhoa.art) — wearable
art, sacred streetwear, and upcycled drops. A front-end "app" for people to
apply, plus a backend-style portal that gives approved ambassadors their
special link, promo code, and live commission stats. Built with Next.js
(App Router), TypeScript, and Tailwind CSS v4.

Modeled on ambassador/referral platforms like [Social Ladder](https://www.socialladderapp.com)
that lead with the program itself: apply → get a code and a link → earn.

## The offer

- Ambassadors' followers get **15% off** anything at wearewhoa.art with the
  ambassador's code.
- Ambassadors earn **10% commission** on every sale their code or link
  drives — flat, at every tier. Tiers unlock perks and recognition, not a
  better rate.
- Free to join, no minimum following.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To explore the portal without applying, log in (`/login` or `/portal`)
with the seeded preview code `WHOA-DEMO15`.

## Site map

- `/` — Landing page: hero, how it works, tiers, FAQ, apply CTA
- `/apply` — Application form; approval is instant in this demo and returns
  a live promo code + special link
- `/login`, `/portal` — Ambassador log-in (by promo code or email)
- `/portal/[code]` — The ambassador dashboard: link/code, live stats, tier
  progress, recent orders, resources (captions/story ideas), payout
  settings
- `/r/[code]` — An ambassador's "special link": logs a click, then
  redirects to wearewhoa.art with the ambassador's code attached

## How it's wired

- `POST /api/apply` (`src/app/api/apply/route.ts`) validates an
  application and calls `createAmbassador` in `src/lib/ambassadorStore.ts`,
  which generates a unique promo code and an ambassador record with
  zeroed stats.
- `POST /api/login` resolves an ambassador by code or email — no
  password. This is a demo-only auth shortcut; see "Known gaps" below.
- `GET /api/ambassador/[code]` returns the full dashboard payload;
  `PATCH /api/ambassador/[code]` updates payout method/destination.
- `GET /r/[code]` (`src/app/r/[code]/route.ts`) is the "special link."
  It records a click via `recordClick` and 302-redirects to
  `https://www.wearewhoa.art/?ref=<code>&promo=<code>`.
- **Storage is in-memory** (`src/lib/ambassadorStore.ts`) — a stand-in for
  a real database, not persistent across restarts or serverless cold
  starts. A seeded demo ambassador (`WHOA-DEMO15`) is created on boot so
  the portal is explorable without applying.

## Known gaps / next steps for production

This is a front-end build with mocked backend and no real commerce
integration:

- **Approval workflow**: every application is auto-approved instantly.
  Wire this to a real review queue (or an auto-approval rule you actually
  want) before opening applications publicly.
- **Auth**: login is by promo code or email, no password or session. Add
  real authentication (magic link, password + hashing, or an identity
  provider) before the portal handles real payout details at scale.
- **Order attribution & commission**: `/r/[code]` redirects to the live
  store with `ref`/`promo` params, but this app doesn't control
  wearewhoa.art's storefront, so orders placed there are **not** reported
  back automatically. Wiring real tracking needs one of:
  - A Shopify (or equivalent) discount-code deep link plus an
    order-webhook that calls back into `/api/ambassador/[code]` to log
    sales and commission, or
  - A dedicated affiliate/referral platform (e.g. Social Ladder itself,
    Refersion, GoAffPro) sitting in front of or alongside the storefront.
  Until then, the stats shown for real (non-demo) ambassadors will show
  clicks but no real orders/commission.
- **Payouts**: payout method/destination are saved but nothing actually
  disburses money. Wire up Stripe Connect, PayPal Payouts, or a manual
  payout process before promising ambassadors real payment.
- **Persistence**: replace the in-memory `ambassadorStore.ts` with a real
  database before taking real applications.
- Replace placeholder contact/social links in `Footer.tsx` with real ones
  if they differ from what's used here.

## Theme note

This app couldn't reach `wearewhoa.art` directly while it was built (the
build environment's network policy blocked the domain), so the palette,
fonts, and layout here are an original interpretation of WHOA's public
brand identity — "Wearable Art, Sacred Streetwear & Upcycled Drops," a
collector's streetwear/art brand with 1-of-1 pieces and a physical spot
(the WHOADEGA) — rather than a pixel match to the live site. Brand tokens
live in `src/app/globals.css` (`:root` and `@theme inline`) if you want to
swap in the real palette/fonts:

- **Palette**: near-black (`ink-*`) background, warm off-white (`bone-*`)
  foreground, a flame orange→magenta gradient as the primary accent, acid
  green as a tertiary pop.
- **Fonts**: Anton (display/headlines), Inter (body), JetBrains Mono
  (codes, stats, links) — all via `next/font/google`.

## Stack

Next.js 16 (App Router, Turbopack) · TypeScript · Tailwind CSS v4 · Anton +
Inter + JetBrains Mono via `next/font`.
