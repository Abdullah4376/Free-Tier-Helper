import { Router } from "express";
import { db } from "@workspace/db";
import { portfolioItemsTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";

const router = Router();

router.get("/portfolio", async (_req, res) => {
  const items = await db.select().from(portfolioItemsTable).orderBy(desc(portfolioItemsTable.createdAt));
  res.json(items.map((item) => ({ ...item, tags: item.tags ?? [] })));
});

router.post("/portfolio", async (req, res) => {
  const { title, category, beforeCopy, afterCopy, lessonId, feedbackSummary, overallScore, tags } = req.body;
  const [item] = await db.insert(portfolioItemsTable).values({
    title,
    category,
    beforeCopy: beforeCopy ?? null,
    afterCopy,
    lessonId: lessonId ?? null,
    feedbackSummary: feedbackSummary ?? null,
    overallScore: overallScore ?? null,
    tags: tags ?? [],
  }).returning();
  res.status(201).json({ ...item, tags: item.tags ?? [] });
});

router.get("/portfolio/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const [item] = await db.select().from(portfolioItemsTable).where(eq(portfolioItemsTable.id, id));
  if (!item) { res.status(404).json({ error: "Not found" }); return; }
  res.json({ ...item, tags: item.tags ?? [] });
});

router.patch("/portfolio/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const updates: Record<string, unknown> = {};
  const allowed = ["title", "category", "beforeCopy", "afterCopy", "feedbackSummary", "overallScore", "tags"];
  for (const key of allowed) {
    if (req.body[key] !== undefined) updates[key] = req.body[key];
  }
  const [item] = await db.update(portfolioItemsTable)
    .set(updates)
    .where(eq(portfolioItemsTable.id, id))
    .returning();
  if (!item) { res.status(404).json({ error: "Not found" }); return; }
  res.json({ ...item, tags: item.tags ?? [] });
});

router.delete("/portfolio/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  await db.delete(portfolioItemsTable).where(eq(portfolioItemsTable.id, id));
  res.status(204).send();
});

export default router;
