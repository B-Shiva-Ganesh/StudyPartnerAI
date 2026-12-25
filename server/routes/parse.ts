import { Router } from "express";
import { parsePdf, parseDocx, parsePptx, parseXlsx, parseText } from "../services/parser";
import { asyncHandler } from "../utils/asyncHandler";
import { HttpError } from "../utils/errors";
import { saveDocument } from "../services/database";
import { randomUUID } from "node:crypto";

const router = Router();

const SUPPORTED_TYPES: readonly string[] = ["pdf", "docx", "pptx", "xlsx", "txt"];
const MAX_BYTES = Number(process.env.MAX_UPLOAD_MB || 30) * 1024 * 1024;

function decodeUpload(value: string, type: string): Buffer {
  const encoded = value.replace(/^data:[^,]+,/, "");
  if (!/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(encoded)) {
    throw new HttpError(400, "File content is not valid base64.");
  }
  const estimatedBytes = Math.floor(encoded.length * 3 / 4);
  if (!estimatedBytes || estimatedBytes > MAX_BYTES) {
    throw new HttpError(413, `File must be between 1 byte and ${Math.floor(MAX_BYTES / 1024 / 1024)} MB.`);
  }
  const buffer = Buffer.from(encoded, "base64");
  const isPdf = type === "pdf" && buffer.subarray(0, 5).toString() === "%PDF-";
  const isText = type === "txt";
  const isOfficeArchive = ["docx", "pptx", "xlsx"].includes(type) && buffer.subarray(0, 2).toString() === "PK";
  if (!(isPdf || isText || isOfficeArchive)) {
    throw new HttpError(415, `The file content does not match the .${type} format.`);
  }
  return buffer;
}

// File parsing (PDF, DOCX, PPTX, XLSX, TXT) -- extraction only, no AI call.
// Body: { fileName, fileType, base64Data }  ->  { text }
router.post(
  "/parse",
  asyncHandler(async (req, res) => {
    const { fileName, fileType, base64Data } = req.body ?? {};

    if (typeof base64Data !== "string" || !base64Data) {
      throw new HttpError(400, "Missing file content (base64Data).");
    }

    const type = String(fileType ?? "").toLowerCase();
    if (!SUPPORTED_TYPES.includes(type)) {
      throw new HttpError(
        400,
        `Unsupported file type ".${type}". Supported: PDF, DOCX, PPTX, XLSX, TXT.`
      );
    }

    const buffer = decodeUpload(base64Data, type);
    const id = typeof req.body.id === "string" && /^[\w-]{1,100}$/.test(req.body.id) ? req.body.id : randomUUID();
    console.log(`[parse] ${type}, ${buffer.length} bytes`);

    let text = "";
    try {
      switch (type) {
        case "pdf":
          text = await parsePdf(buffer);
          break;
        case "docx":
          text = await parseDocx(buffer);
          break;
        case "pptx":
          text = await parsePptx(buffer);
          break;
        case "xlsx":
          text = await parseXlsx(buffer);
          break;
        default:
          text = parseText(buffer);
      }
    } catch (error: any) {
      throw new HttpError(
        422,
        `Couldn't read ${fileName ?? "this file"} as a ${type.toUpperCase()}: ${error?.message ?? "unknown error"}`
      );
    }

    saveDocument({ id, name: String(fileName ?? "Untitled").slice(0, 255), type, sizeBytes: buffer.length, parsedText: text.trim(), originalBlob: buffer });
    res.json({ id, text: text.trim() });
  })
);

export default router;
