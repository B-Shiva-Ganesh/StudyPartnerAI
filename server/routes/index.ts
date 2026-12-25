import { Router } from "express";
import parseRoute from "./parse";
import analyzeRoute from "./analyze";
import chatRoute from "./chat";
import generateToolRoute from "./generateTool";
import { getModel, isGeminiConfigured } from "../services/gemini";
import persistenceRoute from "./persistence";
import { getDocumentBlob } from "../services/database";

const router = Router();

// Cheap "is the backend up, and does it have a key?" check. Never returns the key.
router.get("/api/health", (_req, res) => {
  res.json({ ok: true, geminiConfigured: isGeminiConfigured(), model: getModel() });
});
router.get("/api/study/documents/:id/file", (req, res) => {
  const file = getDocumentBlob(req.params.id);
  if (!file) return res.status(404).json({ error: "Original document not found." });
  const mime = file.type === "pdf" ? "application/pdf" : "application/octet-stream";
  res.type(mime).setHeader("Content-Disposition", `attachment; filename*=UTF-8''${encodeURIComponent(file.name)}`).send(file.original_blob);
});

router.use("/api/study", parseRoute);
router.use("/api/study", analyzeRoute);
router.use("/api/study", chatRoute);
router.use("/api/study", generateToolRoute);
router.use(persistenceRoute);

export default router;
