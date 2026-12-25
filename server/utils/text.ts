// Limits that keep a single request from sending an unbounded amount of text
// (and tokens) to Gemini.
export const MAX_MATERIAL_CHARS = 100_000;
export const MAX_MATERIALS = 10;
export const MAX_INLINE_PDFS = 3;

export function truncate(text: unknown, max: number = MAX_MATERIAL_CHARS): string {
  const value = typeof text === "string" ? text : "";
  return value.length > max
    ? value.slice(0, max) + "\n\n[...material truncated for length...]"
    : value;
}

export function retrieveRelevantText(text: unknown, query: string, maxChars = 18_000): string {
  const source = typeof text === "string" ? text : "";
  if (!source.trim()) return "";
  const terms = Array.from(new Set(query.toLowerCase().match(/[\p{L}\p{N}]{3,}/gu) ?? []));
  const chunks = source.split(/\n{2,}|(?=--- (?:Page|Slide|Sheet):? )/i)
    .map((content) => content.trim()).filter(Boolean)
    .flatMap((content) => {
      if (content.length <= 1800) return [content];
      const pieces: string[] = [];
      for (let i = 0; i < content.length; i += 1500) pieces.push(content.slice(i, i + 1500));
      return pieces;
    });
  const ranked = chunks.map((content, index) => {
    const lower = content.toLowerCase();
    const score = terms.reduce((total, term) => total + (lower.match(new RegExp(`\\b${term}\\b`, "g"))?.length ?? 0), 0);
    return { content, index, score };
  });
  const selected = ranked.filter((chunk) => chunk.score > 0).sort((a, b) => b.score - a.score || a.index - b.index).slice(0, 12);
  const chosen = (selected.length ? selected : ranked.slice(0, 8)).sort((a, b) => a.index - b.index);
  let output = "";
  for (const chunk of chosen) {
    const addition = `${output ? "\n\n" : ""}${chunk.content}`;
    if (output.length + addition.length > maxChars) break;
    output += addition;
  }
  return output;
}
