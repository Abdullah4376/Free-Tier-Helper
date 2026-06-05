import { pgTable, serial, text, integer, real, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const skillMasteryTable = pgTable("skill_mastery", {
  id: serial("id").primaryKey(),
  skillId: text("skill_id").notNull().unique(),
  skillName: text("skill_name").notNull(),
  masteryLevel: integer("mastery_level").notNull().default(0),
  practiceCount: integer("practice_count").notNull().default(0),
  averageScore: real("average_score"),
  lastPracticed: timestamp("last_practiced", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertSkillMasterySchema = createInsertSchema(skillMasteryTable).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertSkillMastery = z.infer<typeof insertSkillMasterySchema>;
export type SkillMastery = typeof skillMasteryTable.$inferSelect;
