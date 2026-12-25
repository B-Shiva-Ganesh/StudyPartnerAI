import type { NotesResult } from "../../types";

export default function NotesViewer({ data }: { data: NotesResult }) {
  return (
    <div className="notes-viewer">
      <h2>{data.title}</h2>

      {data.sections.map((section) => (
        <div className="ai-card" key={section.heading}>
          <h3>{section.heading}</h3>
          <p>{section.content}</p>
        </div>
      ))}

      {data.cheatSheet.length > 0 && (
        <div className="ai-card">
          <h3>Cheat sheet</h3>
          <ul>
            {data.cheatSheet.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
