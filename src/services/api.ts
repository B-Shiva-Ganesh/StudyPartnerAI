import { API_BASE } from "../constants";
import type {
  MaterialAnalysisReport,
  FlashcardItem,
  QuizQuestion,
  ToolType,
  MaterialForTool,
  ChatMessage,
  ChatCitation,
  ActiveMaterialForChat,
} from "../types";

// Re-export so existing imports of these types from "../services/api" still
// sites keep working — the canonical definitions live in src/types.
export type {
  MaterialAnalysisReport,
  FlashcardItem,
  QuizQuestion,
  ToolType,
  MaterialForTool,
  ChatMessage,
  ChatCitation,
  ActiveMaterialForChat,
};

// ---------------------------------------------------------------------------
// One request helper for every API call, so errors look the same everywhere.
// Throws an Error whose message is safe to show the user as-is.
// ---------------------------------------------------------------------------
async function post<T>(path: string, body: unknown): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    // fetch() only throws when the request never got an answer at all --
    // typically the backend isn't running or crashed on startup.
    throw new Error(
      "Couldn't reach the backend. Make sure `npm run dev` is running and check its terminal for errors."
    );
  }

  const raw = await response.text();
  let data: any = null;
  try {
    data = raw ? JSON.parse(raw) : null;
  } catch {
    data = null;
  }

  if (!response.ok) {
    throw new Error(data?.error || data?.message || `Request failed (server returned ${response.status}).`);
  }
  if (data === null) {
    // e.g. an HTML page came back instead of JSON -- wrong URL or proxy.
    throw new Error(`The server's reply to ${path} wasn't valid JSON — is the API path correct?`);
  }
  return data as T;
}

export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      const result = reader.result as string;
      resolve(result.split(",")[1]);
    };

    reader.onerror = () => reject(new Error(`Couldn't read "${file.name}" in the browser.`));
    reader.readAsDataURL(file);
  });
}

export interface ParseResult {
  text: string;
  // Returned so callers can reuse it (PDFs are also sent to Gemini inline)
  // instead of reading and encoding the file a second time.
  base64Data: string;
}

export async function uploadDocument(
  file: File,
  onProgress: (progress: number) => void,
  id: string
): Promise<ParseResult> {
  onProgress(10);
  const base64Data = await fileToBase64(file);
  onProgress(40);

  const extension = file.name.split(".").pop()?.toLowerCase() || "";
  const { text } = await post<{ text: string }>("/api/study/parse", {
    id,
    fileName: file.name,
    fileType: extension,
    base64Data,
  });

  onProgress(100);
  return { text: typeof text === "string" ? text : "", base64Data };
}

export async function listDocuments() {
  return postGet<{ documents: Array<{ id: string; name: string; type: string; sizeBytes: number; uploadedAt: string; parsedText: string; analysis: MaterialAnalysisReport | null }> }>("/api/study/documents");
}

const inFlightGets = new Map<string, Promise<unknown>>();
function postGet<T>(path: string): Promise<T> {
  const existing = inFlightGets.get(path);
  if (existing) return existing as Promise<T>;
  const request = (async () => {
    const response = await fetch(`${API_BASE}${path}`);
    const raw = await response.text();
    let data: any = null;
    try { data = raw ? JSON.parse(raw) : null; } catch { /* report a useful API error below */ }
    if (!response.ok || !data) {
      throw new Error(data?.error || (raw && !data ? `The backend returned a non-JSON error for ${path} (${response.status}).` : `Request failed (${response.status}).`));
    }
    return data as T;
  })();
  inFlightGets.set(path, request);
  void request.finally(() => inFlightGets.delete(path)).catch(() => {});
  return request as Promise<T>;
}

export async function deleteDocument(id: string) {
  const response = await fetch(`${API_BASE}/api/study/documents/${encodeURIComponent(id)}`, { method: "DELETE" });
  if (!response.ok) throw new Error("Couldn't delete the saved document.");
}

export async function saveResource<T>(type: string, content: T, id?: string) {
  return post<{ resource: { id: string; type: string; title: string; content: T; createdAt: string; updatedAt: string } }>("/api/study/resources", { type, content, id });
}

export async function listResources() {
  return postGet<{ resources: Array<{ id: string; type: string; title: string; content: unknown; createdAt: string; updatedAt: string }> }>("/api/study/resources");
}

const asArray = <T>(value: unknown): T[] => (Array.isArray(value) ? (value as T[]) : []);

export async function analyzeMaterial(params: {
  fileName: string;
  fileType: string;
  textContent: string;
  base64Data?: string;
  documentId?: string;
}): Promise<MaterialAnalysisReport> {
  const { report } = await post<{ report?: Partial<MaterialAnalysisReport> }>(
    "/api/study/analyze-material",
    params
  );

  // The UI renders every field, so make sure each exists.
  return {
    overview: typeof report?.overview === "string" ? report.overview : "",
    keyConcepts: asArray(report?.keyConcepts),
    inconsistencies: asArray(report?.inconsistencies),
    missingInfo: asArray(report?.missingInfo),
    suggestedTopics: asArray(report?.suggestedTopics),
  };
}

export async function sendChatMessage(params: {
  messages: ChatMessage[];
  activeMaterials: ActiveMaterialForChat[];
  topic?: string;
  difficulty?: "none" | "beginner" | "intermediate" | "advanced";
}): Promise<{ text: string; citations: ChatCitation[] }> {
  const result = await post<{ text?: string; citations?: ChatCitation[] }>("/api/study/chat", {
    ...params,
    // Only what the server needs -- not the citation objects on past replies.
    messages: params.messages.map(({ sender, text }) => ({ sender, text })),
  });

  return { text: result.text ?? "", citations: asArray(result.citations) };
}

export async function generateTool<T>(
  params: {
    toolType: ToolType;
    topic: string;
    activeMaterials: MaterialForTool[];
    additionalInstructions?: string;
  },
  // Optional runtime shape check; failing it gives a clear "try again"
  // instead of a viewer crashing on unexpected data.
  isValid?: (data: unknown) => boolean
): Promise<T> {
  const data = await post<unknown>("/api/study/generate-tool", params);

  if (isValid && !isValid(data)) {
    throw new Error("The AI returned an unexpected format. Please try generating again.");
  }
  return data as T;
}
