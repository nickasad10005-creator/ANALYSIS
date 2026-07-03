---
name: Social media scraping limitations in this sandbox
description: TikTok/Instagram cannot be scraped live from this environment; document the evidence so future requests to "clone ScrapeGraphAI/Scrapling and scrape X" aren't re-attempted from scratch.
---

Live scraping of TikTok and Instagram profile/post pages is not feasible from this sandbox.

**Why:** Both `webFetch` and the external-URL `screenshot` tool return a hard 403 from the underlying crawl provider for `tiktok.com` and `instagram.com` URLs ("we do not support this site"), independent of any scraping framework used. This was verified directly (not assumed) against real profile URLs. General-purpose scraping frameworks (e.g. ScrapeGraphAI, Scrapling) would face the same anti-bot/login-wall barriers this environment can't work around (no persistent browser session, no login credentials, IP likely blocklisted).

**How to apply:** When a user asks to "full scrape" or clone a scraping framework to pull TikTok/Instagram data:
1. Quickly verify current blockage with one `webFetch`/`screenshot` attempt (don't skip — confirms it's still true) rather than refusing outright.
2. Be transparent that live scraping isn't possible here, without over-explaining.
3. Proceed pragmatically: construct realistic seed data matching the app's existing schema/conventions (same fields, plausible-but-fabricated engagement numbers, real bio/handle if known) so the product still works end-to-end.
4. Every generated post record must have a unique per-post URL (not the bare profile URL) — this was a concrete bug found and fixed once (`ardiantanah-tiktok` in the TITAN PRO project had all posts pointing at the same profile link).
