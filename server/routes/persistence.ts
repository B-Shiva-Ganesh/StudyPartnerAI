import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { HttpError } from "../utils/errors";
import { deleteDocument, listDocuments, listResources, removeResource, saveResource } from "../services/database";

const router = Router();
router.get("/api/study/documents", (_req, res) => res.json({ documents: listDocuments() }));
router.delete("/api/study/documents/:id", (req, res) => {
  if (!deleteDocument(req.params.id)) throw new HttpError(404, "Document not found.");
  res.status(204).end();
});
router.get("/api/study/resources", (_req, res) => res.json({ resources: listResources() }));
router.post("/api/study/resources", asyncHandler(async (req, res) => {
  const { type, content, id } = req.body ?? {};
  if (typeof type !== "string" || !type || content === undefined) throw new HttpError(400, "Resource type and content are required.");
  res.json({ resource: saveResource(type, content, typeof id === "string" ? id : undefined) });
}));
router.delete("/api/study/resources/:id", (req, res) => {
  if (!removeResource(req.params.id)) throw new HttpError(404, "Resource not found.");
  res.status(204).end();
});
export default router;
