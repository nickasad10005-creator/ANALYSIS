# Titan Pro Analytics

Social media analytics dashboard tracking TikTok/Instagram accounts of local Lumajang (Indonesia) creators and businesses — shows follower counts, engagement rates, top posts, hashtag/mention breakdowns, and growth trends per account.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080, proxied at `/api`)
- `pnpm --filter @workspace/titan-pro run dev` — run the frontend (proxied at `/`)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM (`analytics_cache` table — 1hr TTL cache of account analytics JSON blobs)
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Frontend: React + Vite, wouter routing, TanStack Query, shadcn/ui + Tailwind, recharts, framer-motion
- Build: esbuild (CJS bundle)

## Where things live

- `lib/api-spec/openapi.yaml` — API contract (accounts list/detail/refresh + health)
- `artifacts/api-server/src/data/accounts.ts` — seed dataset: real TikTok/Instagram account + post data for Lumajang creators (ported from the original static site's scraped content)
- `artifacts/api-server/src/routes/accounts.ts` — account routes with DB cache fallback to seed data
- `lib/db/src/schema/cache.ts` — `analyticsCache` table
- `artifacts/titan-pro/src/pages/` — `home.tsx` (account grid) and `account.tsx` (per-account analytics detail)
- `artifacts/titan-pro/src/index.css` — dark purple/teal theme, Jersey 10 (display) + Space Grotesk/DM Sans/Inter/Space Mono fonts

## Product

- Home page: grid of tracked accounts (TikTok/Instagram) with follower count, engagement rate, tags; filterable by platform.
- Account detail page: full analytics — profile stats, top posts, performance distribution, hashtags/mentions, monthly/day-of-week performance, growth chart, benchmarks, AI-style insights.
- Data source: seed dataset ported from the original TITAN PRO static site (nickasad10000-sys.github.io) containing real account bios and post-level TikTok/Instagram data; served with a 1-hour DB-backed cache, falling back to seed data.

## User preferences

- User is Indonesian-speaking; product content (labels, categories) is in Indonesian.

## Gotchas

- Account slugs are platform-specific, e.g. `majangmejeng-tiktok` / `majangmejeng-instagram` (not just the bare handle) — see `accounts.ts` for the full slug list. Now 8 accounts total, including `itsnisyananda-tiktok` and `nisyanandaa-instagram`.
- Live scraping via ScrapeGraphAI/Scrapling against TikTok/Instagram was not implemented (impractical against platform anti-bot measures in this sandbox — confirmed both platforms return 403 even via the fetch/screenshot tools); the app instead reuses/constructs realistic seed data matching the existing schema, with the user informed of this limitation.
- Every post entry in `accounts.ts` must have a unique per-post `url` (e.g. `.../video/{id}` or `.../p/{code}`), never the bare profile URL — a past bug had all of `ardiantanah-tiktok`'s post URLs pointing at the profile link instead of distinct video URLs.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
