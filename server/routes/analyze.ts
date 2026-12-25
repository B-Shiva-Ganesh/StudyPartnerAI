import { Router } from "express";
import { generateJson } from "../services/gemini";
import { analyzeMaterialSchema } from "../utils/schemas";
import { buildAnalyzeMaterialPrompt } from "../utils/prompts";
import { asyncHandler } from "../utils/asyncHandler";
import { HttpError } from "../utils/errors";
import { truncate } from "../utils/text";
import { saveAnalysis } from "../services/database";

const router = Router();

interface RawReport {
  overview?: unknown;
  keyConcepts?: unknown;
  inconsistencies?: unknown;
  missingInfo?: unknown;
  suggestedTopics?: unknown;
}

const asArray = (value: unknown): any[] => (Array.isArray(value) ? value : []);

// Document analysis: overview, key concepts, inconsistencies, missing info,
// suggested topics.
// Body: { fileName, fileType, textContent, base64Data? }  ->  { report }
router.post(
  "/analyze-material",
  asyncHandler(async (req, res) => {
    const { fileName, fileType, textContent, base64Data } = req.body ?? {};

    const type = String(fileType ?? "").toLowerCase();
    const text = truncate(textContent);
    const inlinePdf = type === "pdf" && typeof base64Data === "string" && base64Data.length > 0;

    if (!text.trim() && !inlinePdf) {
      throw new HttpError(400, "This file has no readable text to analyze.");
    }

    const parts: any[] = [];
    let promptText = buildAnalyzeMaterialPrompt(String(fileName ?? "Untitled"), type, text);

    if (inlinePdf) {
      parts.push({ inlineData: { mimeType: "application/pdf", data: base64Data } });
      promptText +=
        "\nNote: The full PDF has also been attached directly. Use it to verify visual notes, layouts, math formulas, or figures.";
    }
    parts.push({ text: promptText });

    const raw = await generateJson<RawReport>({
      contents: [{ role: "user", parts }],
      config: {
        responseMimeType: "application/json",
        responseSchema: analyzeMaterialSchema,
      },
    });

    // Guarantee the shape the frontend renders, whatever the model returned.
    const report = {
      overview: typeof raw.overview === "string" ? raw.overview : "",
      keyConcepts: asArray(raw.keyConcepts).filter(
        (c) => c && typeof c.name === "string" && typeof c.description === "string"
      ),
      inconsistencies: asArray(raw.inconsistencies).filter((s) => typeof s === "string"),
      missingInfo: asArray(raw.missingInfo).filter((s) => typeof s === "string"),
      suggestedTopics: asArray(raw.suggestedTopics).filter((s) => typeof s === "string"),
    };

    if (typeof req.body.documentId === "string") saveAnalysis(req.body.documentId, report);
    res.json({ report });
  })
);

export default router;
