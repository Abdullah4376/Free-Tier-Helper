import { db } from "@workspace/db";
import { lessonProgressTable } from "@workspace/db";
import { curriculum } from "../data/curriculum";
import type { Router } from "express";
import { Router as createRouter } from "express";

const router: Router = createRouter();

router.get("/curriculum", async (_req, res) => {
  const progressRows = await db.select().from(lessonProgressTable);
  const completedIds = new Set(
    progressRows.filter((p) => p.isCompleted).map((p) => p.lessonId),
  );

  const enriched = curriculum.map((section) => ({
    ...section,
    units: section.units.map((unit) => ({
      ...unit,
      lessons: unit.lessons.map((lesson) => ({
        id: lesson.id,
        unitId: lesson.unitId,
        title: lesson.title,
        order: lesson.order,
        isCompleted: completedIds.has(lesson.id),
        xpReward: lesson.xpReward,
      })),
    })),
  }));

  res.json(enriched);
});

export default router;
