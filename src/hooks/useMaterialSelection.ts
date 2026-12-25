import { useState } from "react";

// Shared "which uploaded materials are checked" state + toggle, used by
// Chat, Flashcards, and Quiz so each page doesn't reimplement it.
export function useMaterialSelection() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  function toggle(id: string) {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]));
  }

  function reset() {
    setSelectedIds([]);
  }

  return { selectedIds, toggle, reset };
}
