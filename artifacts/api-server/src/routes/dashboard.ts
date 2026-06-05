import { Router } from "express";
import { db } from "@workspace/db";
import { userProgressTable, portfolioItemsTable, skillMasteryTable, activityLogTable, lessonProgressTable } from "@workspace/db";
import { desc, gte } from "drizzle-orm";
import { curriculum } from "../data/curriculum";

const router = Router();

router.get("/dashboard/summary", async (_req, res) => {
  const progressRows = await db.select().from(userProgressTable).limit(1);
  const progress = progressRows[0] ?? {
    currentStreak: 0, longestStreak: 0, totalXp: 0, level: 1,
    levelName: "Novice", xpToNextLevel: 100, totalLessonsCompleted: 0, totalWordsWritten: 0,
  };

  const portfolioItems = await db.select({ id: portfolioItemsTable.id }).from(portfolioItemsTable);

  const skills = await db.select().from(skillMasteryTable).orderBy(skillMasteryTable.masteryLevel).limit(4);

  // Find next incomplete lesson
  const completedRows = await db.select().from(lessonProgressTable);
  const completedIds = new Set(completedRows.filter((r) => r.isCompleted).map((r) => r.lessonId));
  let nextLesson = null;
  outer: for (const section of curriculum) {
    for (const unit of section.units) {
      for (const lesson of unit.lessons) {
        if (!completedIds.has(lesson.id)) {
          nextLesson = { id: lesson.id, title: lesson.title, unitTitle: unit.title, xpReward: lesson.xpReward };
          break outer;
        }
      }
    }
  }

  res.json({
    currentStreak: progress.currentStreak,
    longestStreak: progress.longestStreak,
    totalXp: progress.totalXp,
    level: progress.level,
    levelName: progress.levelName,
    xpToNextLevel: progress.xpToNextLevel,
    totalLessonsCompleted: progress.totalLessonsCompleted,
    totalWordsWritten: progress.totalWordsWritten,
    portfolioCount: portfolioItems.length,
    weakestSkills: skills,
    nextLesson,
  });
});

router.get("/dashboard/activity", async (req, res) => {
  const days = parseInt(req.query.days as string) || 30;
  const cutoff = new Date(Date.now() - days * 86400000).toISOString().slice(0, 10);

  const logs = await db.select().from(activityLogTable)
    .where(gte(activityLogTable.date, cutoff))
    .orderBy(activityLogTable.date);

  // Fill in zero days
  const logMap = new Map(logs.map((l) => [l.date, l]));
  const result = [];
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10);
    const log = logMap.get(date);
    result.push({
      date,
      wordsWritten: log?.wordsWritten ?? 0,
      lessonsCompleted: log?.lessonsCompleted ?? 0,
      xpEarned: log?.xpEarned ?? 0,
      minutesSpent: log?.minutesSpent ?? 0,
    });
  }

  res.json(result);
});

export default router;
