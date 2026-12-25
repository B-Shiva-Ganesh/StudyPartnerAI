import type { MaterialAnalysisReport } from "../../types";

interface AIResultsProps {
  text: string;
  analysis: MaterialAnalysisReport | null;
  status: "idle" | "loading" | "error";
}

export default function AIResults({ text, analysis, status }: AIResultsProps) {
  return (
    <div className="ai-results">
      <h2>AI Analysis</h2>

      {status === "loading" && (
        <div className="ai-card ai-loading">
          <p>Analyzing this material with Gemini…</p>
        </div>
      )}

      {status === "error" && (
        <div className="ai-card ai-error">
          <p>Analysis failed — the extracted text below is still available.</p>
        </div>
      )}

      {analysis && (
        <>
          <div className="ai-card">
            <h3>Overview</h3>
            <p>{analysis.overview}</p>
          </div>

          {analysis.keyConcepts.length > 0 && (
            <div className="ai-card">
              <h3>Key concepts</h3>
              <ul className="concept-list">
                {analysis.keyConcepts.map((concept) => (
                  <li key={concept.name}>
                    <strong>{concept.name}</strong>
                    <span>{concept.description}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {analysis.missingInfo.length > 0 && (
            <div className="ai-card">
              <h3>Missing information</h3>
              <ul>
                {analysis.missingInfo.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {analysis.inconsistencies.length > 0 && (
            <div className="ai-card">
              <h3>Inconsistencies</h3>
              <ul>
                {analysis.inconsistencies.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {analysis.suggestedTopics.length > 0 && (
            <div className="ai-card">
              <h3>Suggested topics</h3>
              <ul>
                {analysis.suggestedTopics.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}

      <div className="ai-card">
        <h3>Extracted text</h3>
        <pre>{text || "No extracted text."}</pre>
      </div>
    </div>
  );
}
