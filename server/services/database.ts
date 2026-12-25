import "dotenv/config";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

const directory = path.resolve(process.env.DATA_DIR || "./data");
mkdirSync(directory, { recursive: true });
export const database = new DatabaseSync(path.join(directory, "studypartner.sqlite"));
database.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;
  CREATE TABLE IF NOT EXISTS documents (
    id TEXT PRIMARY KEY, name TEXT NOT NULL, type TEXT NOT NULL, size_bytes INTEGER NOT NULL,
    uploaded_at TEXT NOT NULL, parsed_text TEXT NOT NULL, original_blob BLOB NOT NULL,
    analysis_json TEXT, processing_error TEXT
  );
  CREATE TABLE IF NOT EXISTS resources (
    id TEXT PRIMARY KEY, type TEXT NOT NULL, title TEXT NOT NULL, content_json TEXT NOT NULL,
    created_at TEXT NOT NULL, updated_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS chat_sessions (
    id TEXT PRIMARY KEY, title TEXT NOT NULL, messages_json TEXT NOT NULL,
    created_at TEXT NOT NULL, updated_at TEXT NOT NULL
  );
`);

export interface StoredDocument {
  id: string; name: string; type: string; sizeBytes: number; uploadedAt: string;
  parsedText: string; analysis: unknown | null; processingError: string | null;
}

export function listDocuments(): StoredDocument[] {
  return database.prepare("SELECT id,name,type,size_bytes as sizeBytes,uploaded_at as uploadedAt,parsed_text as parsedText,analysis_json,processing_error as processingError FROM documents ORDER BY uploaded_at DESC")
    .all().map((row: any) => ({ ...row, analysis: row.analysis_json ? JSON.parse(row.analysis_json) : null, analysis_json: undefined }));
}

export function saveDocument(doc: { id: string; name: string; type: string; sizeBytes: number; parsedText: string; originalBlob: Buffer }) {
  database.prepare(`INSERT INTO documents(id,name,type,size_bytes,uploaded_at,parsed_text,original_blob)
    VALUES(?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET name=excluded.name,type=excluded.type,size_bytes=excluded.size_bytes,parsed_text=excluded.parsed_text,original_blob=excluded.original_blob`)
    .run(doc.id, doc.name, doc.type, doc.sizeBytes, new Date().toISOString(), doc.parsedText, doc.originalBlob);
}

export function getDocumentBlob(id: string) {
  return database.prepare("SELECT name,type,original_blob FROM documents WHERE id=?").get(id) as { name: string; type: string; original_blob: Buffer } | undefined;
}

export function saveAnalysis(id: string, report: unknown) {
  return database.prepare("UPDATE documents SET analysis_json=?,processing_error=NULL WHERE id=?").run(JSON.stringify(report), id).changes > 0;
}

export function deleteDocument(id: string) {
  return database.prepare("DELETE FROM documents WHERE id=?").run(id).changes > 0;
}

export function saveResource(type: string, content: unknown, id?: string) {
  const resourceId = id || crypto.randomUUID();
  const now = new Date().toISOString();
  const title = (content as any)?.title || `${type} resource`;
  database.prepare(`INSERT INTO resources(id,type,title,content_json,created_at,updated_at) VALUES(?,?,?,?,?,?)
    ON CONFLICT(id) DO UPDATE SET type=excluded.type,title=excluded.title,content_json=excluded.content_json,updated_at=excluded.updated_at`)
    .run(resourceId, type, String(title), JSON.stringify(content), now, now);
  return { id: resourceId, type, title: String(title), content, createdAt: now, updatedAt: now };
}

export function listResources() {
  return database.prepare("SELECT id,type,title,content_json as content,created_at as createdAt,updated_at as updatedAt FROM resources ORDER BY updated_at DESC")
    .all().map((row: any) => ({ ...row, content: JSON.parse(row.content) }));
}

export function removeResource(id: string) {
  return database.prepare("DELETE FROM resources WHERE id=?").run(id).changes > 0;
}
