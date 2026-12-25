import MaterialPicker from "../common/MaterialPicker";

interface GeneratorPanelProps {
  topic: string;
  onTopicChange: (topic: string) => void;
  selectedMaterialIds: string[];
  onToggleMaterial: (id: string) => void;
  onGenerate: () => void;
  isGenerating: boolean;
  generateLabel: string;
  topicPlaceholder?: string;
}

// Shared "configure and generate" chrome for the Study Toolkit pages
// (Flashcards, Quiz, and future tool types). Keeps the topic/material
// picking logic in one place instead of duplicating it per page.
export default function GeneratorPanel({
  topic,
  onTopicChange,
  selectedMaterialIds,
  onToggleMaterial,
  onGenerate,
  isGenerating,
  generateLabel,
  topicPlaceholder,
}: GeneratorPanelProps) {
  const canGenerate = (topic.trim().length > 0 || selectedMaterialIds.length > 0) && !isGenerating;

  return (
    <div className="generator-panel">
      <div>
        <h3>Topic</h3>
        <input
          className="chat-topic-input"
          type="text"
          placeholder={topicPlaceholder || "e.g. Operating Systems — Deadlocks"}
          value={topic}
          onChange={(e) => onTopicChange(e.target.value)}
        />
      </div>

      <div>
        <h3>Source materials (optional)</h3>
        <MaterialPicker
          selectedIds={selectedMaterialIds}
          onToggle={onToggleMaterial}
          emptyHint="No materials uploaded yet — generation will use the topic alone."
        />
      </div>

      <button
        className="generate-btn"
        onClick={onGenerate}
        disabled={!canGenerate}
        type="button"
      >
        {isGenerating ? "Generating…" : generateLabel}
      </button>
    </div>
  );
}
