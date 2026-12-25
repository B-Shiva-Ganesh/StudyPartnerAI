// Empty in development: requests go to /api/... on whatever origin served the
// page. Port 3000 (Express) answers directly; port 5173 (plain Vite) forwards
// /api to port 3000 through the proxy in vite.config.ts. Set VITE_API_BASE_URL
// only if the backend is deployed on a different origin.
export const API_BASE = (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/$/, "");

// Express accepts 50 MB JSON bodies; base64 adds ~33%, so keep files under this.
export const MAX_UPLOAD_MB = 30;

export const SUPPORTED_FILE_TYPES = ["pdf", "docx", "pptx", "xlsx", "txt"] as const;

export const DIFFICULTY_LEVELS = ["none", "beginner", "intermediate", "advanced"] as const;

// Sidebar nav — pages without a path yet render as disabled "soon" items.
export const NAV_ITEMS: { label: string; path: string | null }[] = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "AI Chat", path: "/chat" },
  { label: "Documents", path: "/documents" },
  { label: "Flashcards", path: "/flashcards" },
  { label: "Quiz Generator", path: "/quiz" },
  { label: "More Tools", path: "/toolkit" },
  { label: "History", path: null },
  { label: "Settings", path: null },
];

// The remaining Study Toolkit types — each maps 1:1 to a toolType your
// /api/study/generate-tool endpoint already supports. Rendered as cards on
// the ToolkitHub page, each linking to the generic /toolkit/:toolType page.
export interface ToolkitTypeMeta {
  type: "notes" | "presentation" | "roadmap" | "comparison" | "formulas" | "mindmap";
  label: string;
  description: string;
  route: string;
}

export const TOOLKIT_TYPES: ToolkitTypeMeta[] = [
  {
    type: "notes",
    label: "Revision Notes",
    description: "Structured notes broken into sections, plus a quick cheat sheet.",
    route: "/toolkit/notes",
  },
  {
    type: "presentation",
    label: "Slide Presentation",
    description: "A slide-by-slide deck with bullet points and a speaker script.",
    route: "/toolkit/presentation",
  },
  {
    type: "roadmap",
    label: "Study Roadmap",
    description: "A staged learning path from foundations to mastery.",
    route: "/toolkit/roadmap",
  },
  {
    type: "comparison",
    label: "Comparison Table",
    description: "Contrast two or three related concepts side by side.",
    route: "/toolkit/comparison",
  },
  {
    type: "formulas",
    label: "Formula Sheet",
    description: "Key equations with variables explained and worked examples.",
    route: "/toolkit/formulas",
  },
  {
    type: "mindmap",
    label: "Mind Map",
    description: "Core concepts grouped by importance, with relationships spelled out.",
    route: "/toolkit/mindmap",
  },
];
