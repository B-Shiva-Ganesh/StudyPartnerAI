import type { ToolType } from "../types";

// Runtime shape checks for what the AI returns. The server asks Gemini for a
// schema, but a malformed answer must produce a clear "try again" message
// rather than crash a viewer component with "x.map is not a function".

const isObj = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);
const isStr = (v: unknown): v is string => typeof v === "string";
const isStrArr = (v: unknown): v is string[] => Array.isArray(v) && v.every(isStr);
const isNonEmptyArr = (v: unknown): v is unknown[] => Array.isArray(v) && v.length > 0;

export const isFlashcards = (d: unknown): boolean =>
  isNonEmptyArr(d) && d.every((c) => isObj(c) && isStr(c.question) && isStr(c.answer));

export const isQuiz = (d: unknown): boolean =>
  isNonEmptyArr(d) &&
  d.every(
    (q) =>
      isObj(q) &&
      isStr(q.question) &&
      isStrArr(q.options) &&
      q.options.length >= 2 &&
      typeof q.correctAnswerIndex === "number" &&
      q.correctAnswerIndex >= 0 &&
      q.correctAnswerIndex < q.options.length
  );

export const isNotes = (d: unknown): boolean =>
  isObj(d) &&
  isStr(d.title) &&
  Array.isArray(d.sections) &&
  d.sections.every((s) => isObj(s) && isStr(s.heading) && isStr(s.content)) &&
  isStrArr(d.cheatSheet);

export const isPresentation = (d: unknown): boolean =>
  isNonEmptyArr(d) &&
  d.every((s) => isObj(s) && isStr(s.title) && isStrArr(s.bulletPoints) && isStr(s.summary));

export const isRoadmap = (d: unknown): boolean =>
  isNonEmptyArr(d) &&
  d.every(
    (s) =>
      isObj(s) &&
      isStr(s.stage) &&
      isStr(s.title) &&
      isStr(s.description) &&
      isStrArr(s.keyConcepts) &&
      isStrArr(s.recommendedResources)
  );

export const isComparison = (d: unknown): boolean =>
  isObj(d) &&
  isStr(d.title) &&
  isStrArr(d.headers) &&
  Array.isArray(d.rows) &&
  d.rows.every((r) => isObj(r) && isStr(r.concept) && isStrArr(r.values));

export const isFormulas = (d: unknown): boolean =>
  isObj(d) &&
  isStr(d.title) &&
  Array.isArray(d.formulas) &&
  d.formulas.every(
    (f) =>
      isObj(f) && isStr(f.name) && isStr(f.equation) && isStrArr(f.variables) && isStr(f.application)
  );

export const isMindmap = (d: unknown): boolean =>
  isObj(d) &&
  Array.isArray(d.nodes) &&
  d.nodes.every((n) => isObj(n) && isStr(n.id) && isStr(n.label) && isStr(n.type)) &&
  Array.isArray(d.links) &&
  d.links.every((l) => isObj(l) && isStr(l.source) && isStr(l.target) && isStr(l.relationship));

export const TOOL_GUARDS: Partial<Record<ToolType, (d: unknown) => boolean>> = {
  flashcards: isFlashcards,
  quiz: isQuiz,
  notes: isNotes,
  presentation: isPresentation,
  roadmap: isRoadmap,
  comparison: isComparison,
  formulas: isFormulas,
  mindmap: isMindmap,
};
