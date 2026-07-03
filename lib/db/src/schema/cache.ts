import { pgTable, text, timestamp, jsonb } from "drizzle-orm/pg-core";

export const analyticsCache = pgTable("analytics_cache", {
  slug: text("slug").primaryKey(),
  data: jsonb("data").notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
