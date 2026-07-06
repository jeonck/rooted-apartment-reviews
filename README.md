# Rooted 🌱

**Apartment reviews from people who actually live there.**

Rooted is an MVP for a resident-verified apartment review network. It attacks the
core trust problem in apartment hunting: online reviews are thin, gameable, and
dominated by move-out rage. Rooted only accepts reviews that are:

1. **Location-verified** — written on-site, confirmed by the author's device GPS.
2. **Peer fact-checked** — only verified residents of a building can mark its
   reviews *accurate* or *off-base*.
3. **Give-to-get gated** — write one verified review to earn read-credits, then
   spend them to unlock the honest inside story on any other building.

Live demo: seeded with real building locations in **Austin, TX** (the beachhead city).

## The trust loop

| Action | Effect |
| --- | --- |
| Post a verified review | +3 read-credits, +10 reputation, become a "verified resident" of that building |
| Read a review of *your* building | Free |
| Unlock a review of *another* building | −1 credit |
| Neighbor marks your review "accurate" | +reputation |

The **Trust score** on each building blends verification rate, peer-rated accuracy,
and review volume — so a building with 8 GPS-verified, neighbor-confirmed reviews
outranks one with 2 anonymous rants.

## Business model

The accumulated, verified, structured sentiment data is the asset. It is sellable
B2B to property managers, iBuyers, insurers, and listing platforms
(e.g. apartments.com) as ground-truth resident signal.

## Product decisions (vs. the original brief)

- **Structured category ratings** (management, maintenance, noise, safety, value)
  instead of only free text — more valuable for B2B and lower legal risk.
- **Reputation** (earned trust) is separated from spendable **credits**.
- Peer voting splits **"accurate"** from **"helpful"** so building-mates can't just
  bury uncomfortable truths to protect resale value.
- Framed as a single-metro launch (Austin) because give-to-get only works once a
  beachhead is dense.

## Known MVP limitations (deliberate, see roadmap)

- A single GPS ping proves *presence*, not *residency*. Production needs repeated
  overnight pings or a second factor (lease/utility doc).
- Data persists in-browser (localStorage) for the demo; production needs a shared
  backend, auth, moderation, and a takedown/appeals process (defamation + Fair
  Housing exposure).

## Tech

- Next.js 15 (App Router) + React 19 + TypeScript
- Zero-backend demo: client store via `useSyncExternalStore`, persisted to
  `localStorage`, seeded on first load
- Real browser Geolocation API for the on-site check (with a demo override, since
  your laptop isn't in Austin)

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

> Reset the demo anytime by clearing site data / localStorage key `rooted:v1`.
