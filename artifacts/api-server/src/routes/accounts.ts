import { Router, Request, Response } from "express";
import { ACCOUNTS, ACCOUNT_CARDS } from "../data/accounts.js";
import { db } from "@workspace/db";
import { analyticsCache } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

// Cache TTL: 1 hour
const CACHE_TTL_MS = 60 * 60 * 1000;

function isCacheFresh(updatedAt: Date): boolean {
  return Date.now() - updatedAt.getTime() < CACHE_TTL_MS;
}

// GET /accounts — list all tracked accounts
router.get("/", async (_req: Request, res: Response) => {
  res.json(ACCOUNT_CARDS);
});

// GET /accounts/:slug — get full analytics for an account
router.get("/:slug", async (req: Request, res: Response) => {
  const slug = String(req.params.slug);

  const account = ACCOUNTS.find((a) => a.account.slug === slug);
  if (!account) {
    res.status(404).json({ error: "Account not found" });
    return;
  }

  try {
    // Try to get fresh cached data from DB
    const cached = await db
      .select()
      .from(analyticsCache)
      .where(eq(analyticsCache.slug, slug))
      .limit(1);

    if (cached.length > 0 && isCacheFresh(cached[0].updatedAt)) {
      const data = cached[0].data as Record<string, unknown>;
      res.json({
        ...data,
        lastUpdated: cached[0].updatedAt.toISOString(),
        isFromCache: true,
      });
      return;
    }
  } catch {
    // DB not available, fall through to seed data
  }

  // Return seed data and save to cache
  const response = {
    ...account,
    lastUpdated: new Date().toISOString(),
    isFromCache: false,
  };

  // Try to save to cache
  try {
    await db
      .insert(analyticsCache)
      .values({
        slug,
        data: response as unknown as Record<string, unknown>,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: analyticsCache.slug,
        set: {
          data: response as unknown as Record<string, unknown>,
          updatedAt: new Date(),
        },
      });
  } catch {
    // Cache save failed, that's ok
  }

  res.json(response);
});

// POST /accounts/:slug/refresh — force refresh data
router.post("/:slug/refresh", async (req: Request, res: Response) => {
  const slug = String(req.params.slug);

  const account = ACCOUNTS.find((a) => a.account.slug === slug);
  if (!account) {
    res.status(404).json({ error: "Account not found" });
    return;
  }

  const response = {
    ...account,
    lastUpdated: new Date().toISOString(),
    isFromCache: false,
  };

  // Save/update cache
  try {
    await db
      .insert(analyticsCache)
      .values({
        slug,
        data: response as unknown as Record<string, unknown>,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: analyticsCache.slug,
        set: {
          data: response as unknown as Record<string, unknown>,
          updatedAt: new Date(),
        },
      });
  } catch {
    // Cache save failed, that's ok
  }

  res.json(response);
});

export default router;
