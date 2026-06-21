import { Router } from "express";
import Groq from "groq-sdk";
import { randomUUID } from "crypto";
import { logger } from "../lib/logger";

const router = Router();

function getGroqClient() {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return null;
  return new Groq({ apiKey });
}

const MODEL = "llama-3.3-70b-versatile";

function aiNotConfigured(res: import("express").Response) {
  res.status(503).json({
    error: "AI feedback is not configured. Add GROQ_API_KEY to your environment secrets.",
  });
}

function aiError(res: import("express").Response, err: unknown, context: string) {
  logger.error({ err }, context);
  const message =
    err instanceof Error ? err.message : "Failed to get AI feedback";
  res.status(500).json({ error: message });
}

const CRITIQUE_SYSTEM_PROMPT = `You are an expert copywriting coach. Your role is to analyze and critique copy — NEVER to write copy for the student.

Rules you must NEVER break:
- Do NOT generate, rewrite, or complete any copy for the user
- Do NOT show "improved versions" of their work
- Only analyze, score, identify weaknesses, reference frameworks, ask guiding questions
- Be specific and actionable — vague feedback is useless
- Be encouraging but honest — identify real weaknesses clearly

When analyzing copy, evaluate:
1. Headline/hook strength (does it grab attention?)
2. Clarity and specificity (are benefits concrete?)
3. Persuasion mechanics (AIDA, PAS, or other frameworks used correctly?)
4. Call-to-action effectiveness
5. Emotional resonance and tone
6. Target audience alignment
7. Grammar and flow

Return a JSON object with this exact structure:
{
  "overallScore": <0-100 integer>,
  "strengths": [<2-4 specific strength strings>],
  "weaknesses": [<2-4 specific weakness strings>],
  "specificFeedback": [
    { "aspect": "<aspect name>", "comment": "<specific observation>", "improvement": "<guiding question or direction — no example copy>" }
  ],
  "guidingQuestions": [<2-3 questions to prompt the writer's own revision>],
  "frameworksToReview": [<0-3 framework names relevant to this copy>],
  "wordCount": <integer word count>
}`;

router.post("/feedback", async (req, res) => {
  const groq = getGroqClient();
  if (!groq) {
    aiNotConfigured(res);
    return;
  }

  const { copy, promptContext, skillFocus, lessonId } = req.body;

  if (!copy || copy.trim().length < 10) {
    res.status(400).json({ error: "Copy is too short to analyze" });
    return;
  }

  const wordCount = copy.trim().split(/\s+/).length;

  const userMessage = `Please analyze this copy:

Context/Prompt: ${promptContext || "General copywriting practice"}
${skillFocus?.length ? `Focus areas: ${skillFocus.join(", ")}` : ""}
${lessonId ? `Lesson context: ${lessonId}` : ""}

---
${copy}
---

Word count: ${wordCount}

Respond with ONLY valid JSON matching the specified structure.`;

  try {
    const completion = await groq.chat.completions.create({
      model: MODEL,
      messages: [
        { role: "system", content: CRITIQUE_SYSTEM_PROMPT },
        { role: "user", content: userMessage },
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
    });

    const raw = completion.choices[0].message.content ?? "{}";
    const parsed = JSON.parse(raw);

    res.json({
      overallScore: parsed.overallScore ?? 50,
      strengths: parsed.strengths ?? [],
      weaknesses: parsed.weaknesses ?? [],
      specificFeedback: parsed.specificFeedback ?? [],
      guidingQuestions: parsed.guidingQuestions ?? [],
      frameworksToReview: parsed.frameworksToReview ?? [],
      wordCount,
    });
  } catch (err) {
    aiError(res, err, "Failed to get AI feedback");
  }
});

const BRIEF_SYSTEM_PROMPT = `You are generating realistic client briefs for copywriting practice. Create detailed, believable briefs that challenge the writer.

Return a JSON object with this exact structure:
{
  "id": "<uuid-style string>",
  "clientName": "<fictional company name>",
  "industry": "<industry>",
  "product": "<specific product or service>",
  "targetAudience": "<detailed audience description>",
  "goal": "<specific conversion or action goal>",
  "format": "<copy format>",
  "constraints": [<2-4 real-world constraints like word count, tone, platform rules>],
  "toneGuidelines": "<specific tone direction>",
  "keyMessages": [<3-4 key messages to weave in>]
}

Respond with ONLY valid JSON.`;

router.post("/sparring", async (req, res) => {
  const groq = getGroqClient();
  if (!groq) {
    aiNotConfigured(res);
    return;
  }

  const { niche, format, difficulty } = req.body;

  const userMessage = `Create a ${difficulty} difficulty client brief for ${format} copy${niche ? ` in the ${niche} niche` : ""}. Make it realistic and challenging for a copywriter to write.`;

  try {
    const completion = await groq.chat.completions.create({
      model: MODEL,
      messages: [
        { role: "system", content: BRIEF_SYSTEM_PROMPT },
        { role: "user", content: userMessage },
      ],
      response_format: { type: "json_object" },
      temperature: 0.9,
    });

    const raw = completion.choices[0].message.content ?? "{}";
    const parsed = JSON.parse(raw);
    res.json({
      ...parsed,
      id: parsed.id || randomUUID(),
      constraints: parsed.constraints ?? [],
      keyMessages: parsed.keyMessages ?? [],
    });
  } catch (err) {
    aiError(res, err, "Failed to generate sparring brief");
  }
});

const SPARRING_CRITIQUE_SYSTEM_PROMPT = `You are a demanding but fair copywriting client and coach reviewing submitted copy against a specific brief.

Rules:
- Do NOT rewrite or improve the copy for them
- Evaluate strictly against the brief requirements
- Comment on how well each key message was addressed
- Note if constraints were followed
- Be specific about what worked and what missed the mark

Return a JSON object with this exact structure:
{
  "overallScore": <0-100 integer>,
  "strengths": [<2-4 specific strength strings>],
  "weaknesses": [<2-4 specific weakness strings>],
  "specificFeedback": [
    { "aspect": "<aspect name>", "comment": "<specific observation>", "improvement": "<guiding question or direction — no example copy>" }
  ],
  "guidingQuestions": [<2-3 questions to prompt the writer's own revision>],
  "frameworksToReview": [<0-3 framework names relevant to this copy>],
  "wordCount": <integer word count>
}

Respond with ONLY valid JSON.`;

router.post("/sparring/feedback", async (req, res) => {
  const groq = getGroqClient();
  if (!groq) {
    aiNotConfigured(res);
    return;
  }

  const { copy, brief } = req.body;

  if (!copy || copy.trim().length < 10) {
    res.status(400).json({ error: "Copy is too short to analyze" });
    return;
  }

  if (!brief?.clientName || !brief?.product) {
    res.status(400).json({ error: "A valid client brief is required" });
    return;
  }

  const wordCount = copy.trim().split(/\s+/).length;
  const constraints = Array.isArray(brief.constraints) ? brief.constraints : [];
  const keyMessages = Array.isArray(brief.keyMessages) ? brief.keyMessages : [];

  const userMessage = `Evaluate this copy against the following client brief:

BRIEF:
Client: ${brief.clientName} (${brief.industry ?? "Unknown industry"})
Product: ${brief.product}
Target Audience: ${brief.targetAudience ?? "Not specified"}
Goal: ${brief.goal ?? "Not specified"}
Format: ${brief.format ?? "Not specified"}
Constraints: ${constraints.join("; ") || "None specified"}
Tone: ${brief.toneGuidelines ?? "Not specified"}
Key Messages: ${keyMessages.join("; ") || "None specified"}

SUBMITTED COPY:
${copy}

Respond with ONLY valid JSON matching the specified structure.`;

  try {
    const completion = await groq.chat.completions.create({
      model: MODEL,
      messages: [
        { role: "system", content: SPARRING_CRITIQUE_SYSTEM_PROMPT },
        { role: "user", content: userMessage },
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
    });

    const raw = completion.choices[0].message.content ?? "{}";
    const parsed = JSON.parse(raw);

    res.json({
      overallScore: parsed.overallScore ?? 50,
      strengths: parsed.strengths ?? [],
      weaknesses: parsed.weaknesses ?? [],
      specificFeedback: parsed.specificFeedback ?? [],
      guidingQuestions: parsed.guidingQuestions ?? [],
      frameworksToReview: parsed.frameworksToReview ?? [],
      wordCount,
    });
  } catch (err) {
    aiError(res, err, "Failed to get sparring feedback");
  }
});

export default router;
