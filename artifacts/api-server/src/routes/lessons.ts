import { Router } from "express";
import { db } from "@workspace/db";
import { userProgressTable, lessonProgressTable, activityLogTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { curriculum } from "../data/curriculum";
import { randomUUID } from "crypto";

const router = Router();

const LEVELS = [
  { level: 1, name: "Novice", xpRequired: 0 },
  { level: 2, name: "Apprentice Writer", xpRequired: 100 },
  { level: 3, name: "Copy Craftsman", xpRequired: 350 },
  { level: 4, name: "Persuasion Pro", xpRequired: 750 },
  { level: 5, name: "Conversion Expert", xpRequired: 1350 },
  { level: 6, name: "Direct Response Pro", xpRequired: 2250 },
  { level: 7, name: "Master Copywriter", xpRequired: 3450 },
];

function getLevelInfo(totalXp: number) {
  let current = LEVELS[0];
  for (const lvl of LEVELS) {
    if (totalXp >= lvl.xpRequired) current = lvl;
    else break;
  }
  const next = LEVELS.find((l) => l.xpRequired > current.xpRequired);
  return {
    level: current.level,
    levelName: current.name,
    xpToNextLevel: next ? next.xpRequired - totalXp : 0,
  };
}

function getAllLessons() {
  return curriculum.flatMap((s) => s.units.flatMap((u) => u.lessons.map((l) => ({ ...l, unitTitle: u.title, sectionTitle: s.title }))));
}

router.get("/lessons", async (req, res) => {
  const { unitId, sectionId } = req.query;
  const progressRows = await db.select().from(lessonProgressTable);
  const progressMap = new Map(progressRows.map((p) => [p.lessonId, p]));

  let lessons = getAllLessons();
  if (unitId) lessons = lessons.filter((l) => l.unitId === unitId);
  if (sectionId) lessons = lessons.filter((l) => l.sectionId === sectionId);

  res.json(lessons.map((l) => ({
    id: l.id,
    unitId: l.unitId,
    title: l.title,
    order: l.order,
    isCompleted: progressMap.get(l.id)?.isCompleted ?? false,
    xpReward: l.xpReward,
  })));
});

router.get("/lessons/:id", async (req, res) => {
  const all = getAllLessons();
  const lesson = all.find((l) => l.id === req.params.id);
  if (!lesson) { res.status(404).json({ error: "Lesson not found" }); return; }

  const [progress] = await db.select().from(lessonProgressTable).where(eq(lessonProgressTable.lessonId, lesson.id));
  res.json({ ...lesson, isCompleted: progress?.isCompleted ?? false });
});

router.post("/lessons/:id/complete", async (req, res) => {
  const all = getAllLessons();
  const lesson = all.find((l) => l.id === req.params.id);
  if (!lesson) { res.status(404).json({ error: "Lesson not found" }); return; }

  const { wordCount = 0, quizScore } = req.body;

  const progressRows = await db.select().from(userProgressTable).limit(1);
  let userProgress = progressRows[0];
  if (!userProgress) {
    [userProgress] = await db.insert(userProgressTable).values({}).returning();
  }

  const existing = await db.select().from(lessonProgressTable).where(eq(lessonProgressTable.lessonId, lesson.id));
  if (existing.length > 0 && existing[0].isCompleted) {
    res.json({
      xpAwarded: 0,
      newTotalXp: userProgress.totalXp,
      leveledUp: false,
      newLevel: null,
      newLevelName: null,
      streakUpdated: false,
      newStreak: userProgress.currentStreak,
    });
    return;
  }

  // Mark lesson complete
  if (existing.length === 0) {
    await db.insert(lessonProgressTable).values({
      lessonId: lesson.id,
      isCompleted: true,
      completedAt: new Date(),
      quizScore: quizScore ?? null,
      wordsWritten: wordCount,
    });
  } else {
    await db.update(lessonProgressTable)
      .set({ isCompleted: true, completedAt: new Date(), quizScore: quizScore ?? null, wordsWritten: wordCount })
      .where(eq(lessonProgressTable.lessonId, lesson.id));
  }

  const xpAwarded = lesson.xpReward;
  const newXp = userProgress.totalXp + xpAwarded;
  const oldLevel = userProgress.level;
  const { level: newLevel, levelName, xpToNextLevel } = getLevelInfo(newXp);
  const today = new Date().toISOString().slice(0, 10);
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  const isNewDay = userProgress.lastActivityDate !== today;
  const newStreak = isNewDay
    ? userProgress.lastActivityDate === yesterday ? userProgress.currentStreak + 1 : 1
    : userProgress.currentStreak;

  await db.update(userProgressTable)
    .set({
      totalXp: newXp,
      level: newLevel,
      levelName,
      xpToNextLevel,
      totalWordsWritten: userProgress.totalWordsWritten + wordCount,
      totalLessonsCompleted: userProgress.totalLessonsCompleted + 1,
      currentStreak: newStreak,
      longestStreak: Math.max(userProgress.longestStreak, newStreak),
      lastActivityDate: today,
    })
    .where(eq(userProgressTable.id, userProgress.id));

  // Log activity
  const existingLog = await db.select().from(activityLogTable).where(eq(activityLogTable.date, today));
  if (existingLog.length > 0) {
    await db.update(activityLogTable)
      .set({
        wordsWritten: existingLog[0].wordsWritten + wordCount,
        lessonsCompleted: existingLog[0].lessonsCompleted + 1,
        xpEarned: existingLog[0].xpEarned + xpAwarded,
      })
      .where(eq(activityLogTable.date, today));
  } else {
    await db.insert(activityLogTable).values({
      id: randomUUID(),
      date: today,
      wordsWritten: wordCount,
      lessonsCompleted: 1,
      xpEarned: xpAwarded,
      minutesSpent: 0,
    });
  }

  res.json({
    xpAwarded,
    newTotalXp: newXp,
    leveledUp: newLevel > oldLevel,
    newLevel: newLevel > oldLevel ? newLevel : null,
    newLevelName: newLevel > oldLevel ? levelName : null,
    streakUpdated: isNewDay,
    newStreak,
  });
});

router.post("/lessons/:id/quiz-submit", async (req, res) => {
  const all = getAllLessons();
  const lesson = all.find((l) => l.id === req.params.id);
  if (!lesson) { res.status(404).json({ error: "Lesson not found" }); return; }

  const { answers } = req.body;
  const questions = lesson.quizQuestions || [];
  let score = 0;
  const correctAnswers = questions.map((q: any) => q.correctIndex);
  const explanations = questions.map((q: any) => q.explanation);

  for (let i = 0; i < questions.length; i++) {
    if (answers[i] === questions[i].correctIndex) score++;
  }

  const total = questions.length;
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;

  res.json({
    score,
    total,
    percentage,
    passed: percentage >= 60,
    correctAnswers,
    explanations,
  });
});

export default router;
