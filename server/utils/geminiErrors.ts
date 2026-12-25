import { HttpError } from "./errors";

// Pure helpers (no SDK import) so they can be unit-tested on their own.

export function upstreamStatus(err: any): number | undefined {
  const direct = err?.status ?? err?.error?.code ?? err?.code;
  if (typeof direct === "number") return direct;
  if (typeof direct === "string" && /^\d{3}$/.test(direct)) return Number(direct);

  const message = String(err?.message ?? "");
  const match = message.match(/"code"\s*:\s*(\d{3})/) ?? message.match(/status:?\s*(\d{3})/i);
  return match ? Number(match[1]) : undefined;
}

export function upstreamMessage(err: any): string {
  const raw = String(err?.message ?? err ?? "").trim();
  try {
    const parsed = JSON.parse(raw);
    const inner = parsed?.error?.message;
    if (typeof inner === "string" && inner) return inner;
  } catch {
    // not JSON -- fall through
  }
  const match = raw.match(/"message"\s*:\s*"((?:[^"\\]|\\.)*)"/);
  return match ? match[1].replace(/\\"/g, '"').replace(/\\n/g, " ") : raw;
}

export function isTransient(err: any): boolean {
  const status = upstreamStatus(err);
  if (status === 500 || status === 503 || status === 504) return true;
  return /fetch failed|ECONNRESET|ETIMEDOUT|EAI_AGAIN|socket hang up/i.test(
    String(err?.message ?? "")
  );
}

// Turn whatever the SDK threw into an HttpError with a message a student
// (or you, debugging) can actually act on.
export function toHttpError(err: any, model: string): HttpError {
  if (err instanceof HttpError) return err;

  const status = upstreamStatus(err);
  const message = upstreamMessage(err);

  if (/api key/i.test(message) && (status === 400 || status === 401 || status === 403)) {
    return new HttpError(502, "Gemini rejected the API key. Check GEMINI_API_KEY in your .env file.");
  }
  if (status === 401 || status === 403) {
    return new HttpError(
      502,
      `Gemini denied access. Check that GEMINI_API_KEY is valid and can use the model "${model}".`
    );
  }
  if (status === 404) {
    return new HttpError(
      502,
      `Gemini model "${model}" wasn't found for this API key. Set GEMINI_MODEL in .env to a model you can access.`
    );
  }
  if (status === 429) {
    return new HttpError(429, "Gemini's rate or quota limit was reached. Wait a minute and try again.");
  }
  if (status !== undefined && status >= 500) {
    return new HttpError(503, "Gemini is overloaded right now. Please try again in a few seconds.");
  }
  if (/fetch failed|ECONNRESET|ENOTFOUND|EAI_AGAIN|ETIMEDOUT/i.test(message)) {
    return new HttpError(502, "The server couldn't reach Gemini. Check the server's internet connection.");
  }
  return new HttpError(502, `Gemini request failed: ${message.slice(0, 300)}`);
}

export function parseJsonText<T>(text: string | undefined | null): T {
  const cleaned = (text ?? "")
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "");

  if (!cleaned) {
    throw new HttpError(502, "Gemini returned an empty response. Please try again.");
  }
  try {
    return JSON.parse(cleaned) as T;
  } catch {
    throw new HttpError(502, "Gemini returned a malformed response. Please try again.");
  }
}
