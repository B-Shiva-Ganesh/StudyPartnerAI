export interface MaterialAnalysisReport {
  overview: string;
  keyConcepts: { name: string; description: string }[];
  inconsistencies: string[];
  missingInfo: string[];
  suggestedTopics: string[];
}

export interface StudyMaterial {
  id: string;
  name: string;
  type: string;
  sizeLabel: string;
  uploadedAt: string;
  parsedText: string;
  base64Data?: string;
  analysis: MaterialAnalysisReport | null;
  analysisStatus: "idle" | "loading" | "error";
}

export interface FlashcardItem {
  id: string;
  question: string;
  answer: string;
  hint: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  steps?: string[];
}

export type ToolType =
  | "flashcards"
  | "quiz"
  | "presentation"
  | "roadmap"
  | "notes"
  | "comparison"
  | "formulas"
  | "mindmap";

export interface MaterialForTool {
  name: string;
  parsedText: string;
}

export interface NotesResult {
  title: string;
  sections: { heading: string; content: string }[];
  cheatSheet: string[];
}

export interface PresentationSlide {
  title: string;
  bulletPoints: string[];
  layout: "intro" | "content" | "comparison" | "conclusion";
  summary: string;
}

export interface RoadmapStage {
  stage: string;
  title: string;
  description: string;
  keyConcepts: string[];
  recommendedResources: string[];
}

export interface ComparisonResult {
  title: string;
  headers: string[];
  rows: { concept: string; values: string[] }[];
}

export interface FormulaSheet {
  title: string;
  formulas: { name: string; equation: string; variables: string[]; application: string }[];
}

export interface MindmapNode {
  id: string;
  label: string;
  type: "main" | "sub" | "detail";
}

export interface MindmapLink {
  source: string;
  target: string;
  relationship: string;
}

export interface MindmapResult {
  nodes: MindmapNode[];
  links: MindmapLink[];
}
