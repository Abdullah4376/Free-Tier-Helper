import { Router } from "express";
import { db } from "@workspace/db";
import { userProgressTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

const LEVELS = [
  { level: 1, name: "Novice", xpRequired: 0, xpToNext: 100 },
  { level: 2, name: "Apprentice Writer", xpRequired: 100, xpToNext: 250 },
  { level: 3, name: "Copy Craftsman", xpRequired: 350, xpToNext: 400 },
  { level: 4, name: "Persuasion Pro", xpRequired: 750, xpToNext: 600 },
  { level: 5, name: "Conversion Expert", xpRequired: 1350, xpToNext: 900 },
  { level: 6, name: "Direct Response Pro", xpRequired: 2250, xpToNext: 1200 },
  { level: 7, name: "Master Copywriter", xpRequired: 3450, xpToNext: Infinity },
];

function getLevelInfo(totalXp: number) {
  let currentLevel = LEVELS[0];
  for (const lvl of LEVELS) {
    if (totalXp >= lvl.xpRequired) {
      currentLevel = lvl;
    } else {
      break;
    }
  }
  const nextLevel = LEVELS.find((l) => l.xpRequired > currentLevel.xpRequired);
  const xpToNextLevel = nextLevel
    ? nextLevel.xpRequired - totalXp
    : 0;
  return { level: currentLevel.level, levelName: currentLevel.name, xpToNextLevel };
}

async function getOrCreateProgress() {
  const rows = await db.select().from(userProgressTable).limit(1);
  if (rows.length > 0) return rows[0];
  const [created] = await db.insert(userProgressTable).values({}).returning();
  return created;
}

router.get("/progress", async (req, res) => {
  const progress = await getOrCreateProgress();
  res.json(progress);
});

router.patch("/progress", async (req, res) => {
  const progress = await getOrCreateProgress();
  const updates: Partial<typeof progress> = {};
  if (req.body.totalXp !== undefined) {
    const newXp = req.body.totalXp;
    const { level, levelName, xpToNextLevel } = getLevelInfo(newXp);
    updates.totalXp = newXp;
    updates.level = level;
    updates.levelName = levelName;
    updates.xpToNextLevel = xpToNextLevel;
  }
  if (req.body.totalWordsWritten !== undefined) updates.totalWordsWritten = req.body.totalWordsWritten;
  if (req.body.totalLessonsCompleted !== undefined) updates.totalLessonsCompleted = req.body.totalLessonsCompleted;

  const [updated] = await db.update(userProgressTable)
    .set(updates)
    .where(eq(userProgressTable.id, progress.id))
    .returning();
  res.json(updated);
});

router.post("/progress/streak", async (req, res) => {
  const progress = await getOrCreateProgress();
  const today = new Date().toISOString().slice(0, 10);

  if (progress.lastActivityDate === today) {
    res.json(progress);
    return;
  }

  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  const newStreak = progress.lastActivityDate === yesterday ? progress.currentStreak + 1 : 1;
  const longestStreak = Math.max(progress.longestStreak, newStreak);

  const [updated] = await db.update(userProgressTable)
    .set({ currentStreak: newStreak, longestStreak, lastActivityDate: today })
    .where(eq(userProgressTable.id, progress.id))
    .returning();
  res.json(updated);
});

export default router;
