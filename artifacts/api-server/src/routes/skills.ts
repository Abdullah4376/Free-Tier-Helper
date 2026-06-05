import { Router } from "express";
import { db } from "@workspace/db";
import { skillMasteryTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

const DEFAULT_SKILLS = [
  { skillId: "headlines", skillName: "Headlines & Hooks" },
  { skillId: "ctas", skillName: "CTAs & Offers" },
  { skillId: "storytelling", skillName: "Storytelling" },
  { skillId: "email", skillName: "Email Copy" },
  { skillId: "landing-pages", skillName: "Landing Pages" },
  { skillId: "social-ads", skillName: "Social Ads" },
  { skillId: "research", skillName: "Research & Strategy" },
  { skillId: "psychology", skillName: "Psychology & Persuasion" },
];

async function ensureSkillsExist() {
  const existing = await db.select().from(skillMasteryTable);
  const existingIds = new Set(existing.map((s) => s.skillId));
  const toInsert = DEFAULT_SKILLS.filter((s) => !existingIds.has(s.skillId));
  if (toInsert.length > 0) {
    await db.insert(skillMasteryTable).values(toInsert.map((s) => ({
      skillId: s.skillId,
      skillName: s.skillName,
      masteryLevel: 0,
      practiceCount: 0,
      averageScore: null,
    })));
  }
}

router.get("/skills", async (_req, res) => {
  await ensureSkillsExist();
  const skills = await db.select().from(skillMasteryTable).orderBy(skillMasteryTable.skillName);
  res.json(skills);
});

router.patch("/skills/:skillId", async (req, res) => {
  const { skillId } = req.params;
  const { masteryLevel, practiceCount, averageScore } = req.body;
  const updates: Record<string, unknown> = {};
  if (masteryLevel !== undefined) updates.masteryLevel = masteryLevel;
  if (practiceCount !== undefined) updates.practiceCount = practiceCount;
  if (averageScore !== undefined) updates.averageScore = averageScore;
  updates.lastPracticed = new Date();

  const [skill] = await db.update(skillMasteryTable)
    .set(updates)
    .where(eq(skillMasteryTable.skillId, skillId))
    .returning();
  if (!skill) { res.status(404).json({ error: "Skill not found" }); return; }
  res.json(skill);
});

export default router;
