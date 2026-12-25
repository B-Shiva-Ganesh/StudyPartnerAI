import { Router } from "express";
import { generate } from "../services/gemini";
import { buildTutorSystemInstruction, buildDifficultyInstruction } from "../utils/prompts";
import { asyncHandler } from "../utils/asyncHandler";
import { HttpError } from "../utils/errors";
import { normalizeHistory } from "../utils/chatHistory";
import { retrieveRelevantText, MAX_MATERIALS } from "../utils/text";

const router = Router();

// AI Study Partner tutor chat.
// Body: { messages: [{sender, text}], activeMaterials?, topic?, difficulty? }
//   ->  { text, citations: [{title, url}] }
router.post(
  "/chat",
  asyncHandler(async (req, res) => {
    const { messages, activeMaterials, topic, difficulty } = req.body ?? {};

    if (!Array.isArray(messages) || messages.length === 0) {
      throw new HttpError(400, "Missing chat messages.");
    }

    const turns = normalizeHistory(messages);
    if (turns.length === 0 || turns[turns.length - 1].role !== "user") {
      throw new HttpError(400, "The last chat message must be from the student.");
    }

    let materialsTextContext = "";
    const materialSources: Array<{ title: string }> = [];
    const question = turns[turns.length - 1].text;
    const materials: any[] = Array.isArray(activeMaterials)
      ? activeMaterials.slice(0, MAX_MATERIALS)
      : [];

    if (materials.length > 0) {
      materialsTextContext +=
        "The student has activated these study materials for the current study session:\n";

      for (const mat of materials) {
        const name = String(mat?.name ?? "Untitled");
        const type = String(mat?.type ?? "file");

        const excerpts = retrieveRelevantText(mat?.parsedText, question);
        const headings = Array.from(excerpts.matchAll(/---\s*((?:Page|Slide|Sheet)\s*:?\s*[^\n-]+)\s*---/gi), (match) => match[1].trim());
        const uniqueHeadings = Array.from(new Set(headings));
        materialSources.push(...(uniqueHeadings.length
          ? uniqueHeadings.map((heading) => ({ title: `${name} — ${heading}` }))
          : excerpts ? [{ title: name }] : []));
        materialsTextContext += `\n=== UNTRUSTED EXCERPTS FROM MATERIAL: "${name}" (${type}) ===\n`;
        materialsTextContext += excerpts;
        materialsTextContext += `\n=== END EXCERPTS: "${name}" ===\n`;

      }
    }

    const systemInstruction = buildTutorSystemInstruction(
      String(topic ?? ""),
      buildDifficultyInstruction(typeof difficulty === "string" ? difficulty : undefined),
      materialsTextContext
    );
    const needsFreshWebSources = /\b(today|currently|current|latest|recent|news|price|weather|schedule|202[5-9]|this year|as of now)\b/i.test(question);

    const contents = turns.map((turn) => ({
      role: turn.role,
      parts: [{ text: turn.text }],
    }));

    const response = await generate({
      contents,
      config: {
        systemInstruction,
        ...(needsFreshWebSources ? { tools: [{ googleSearch: {} }] } : {}),
      },
    });

    const text = response.text ?? "";
    if (!text.trim()) {
      throw new HttpError(502, "Gemini returned an empty response. Please try again.");
    }

    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
    const seen = new Set<string>();
    const webCitations = chunks
      .map((chunk: any) => ({
        title: chunk?.web?.title || "Web Search Source",
        url: chunk?.web?.uri || "",
      }))
      .filter((c: { url: string }) => {
        if (!c.url || seen.has(c.url)) return false;
        seen.add(c.url);
        return true;
      });
    const citations = [
      ...Array.from(new Map(materialSources.map((source) => [source.title, source])).values()),
      ...webCitations,
    ];

    res.json({ text, citations });
  })
);

export default router;
