import type { FormulaSheet } from "../../types";

export default function FormulasViewer({ data }: { data: FormulaSheet }) {
  return (
    <div className="formulas-viewer">
      <h2>{data.title}</h2>
      {data.formulas.map((formula) => (
        <div className="ai-card formula-card" key={formula.name}>
          <h3>{formula.name}</h3>
          <p className="formula-equation">{formula.equation}</p>

          {formula.variables.length > 0 && (
            <ul>
              {formula.variables.map((variable) => (
                <li key={variable}>{variable}</li>
              ))}
            </ul>
          )}

          <p className="formula-application">{formula.application}</p>
        </div>
      ))}
    </div>
  );
}
