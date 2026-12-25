import { useMaterialsStore } from "../../store/materialsStore";
import EmptyState from "./EmptyState";

interface MaterialPickerProps {
  selectedIds: string[];
  onToggle: (id: string) => void;
  emptyHint?: string;
}

// Checkbox list of uploaded materials. Used by Chat directly and by
// GeneratorPanel (Flashcards/Quiz) — previously duplicated in both places.
export default function MaterialPicker({ selectedIds, onToggle, emptyHint }: MaterialPickerProps) {
  const materials = useMaterialsStore((state) => state.materials);

  if (materials.length === 0) {
    return <EmptyState>{emptyHint || "Upload a document in Documents first."}</EmptyState>;
  }

  return (
    <ul className="chat-material-list">
      {materials.map((m) => (
        <li key={m.id}>
          <label>
            <input
              type="checkbox"
              checked={selectedIds.includes(m.id)}
              onChange={() => onToggle(m.id)}
            />
            {m.name}
          </label>
        </li>
      ))}
    </ul>
  );
}
