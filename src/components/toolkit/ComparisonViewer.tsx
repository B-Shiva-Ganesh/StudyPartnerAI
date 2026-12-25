import type { ComparisonResult } from "../../types";

export default function ComparisonViewer({ data }: { data: ComparisonResult }) {
  return (
    <div className="comparison-viewer">
      <h2>{data.title}</h2>
      <div className="comparison-table-wrap">
        <table className="comparison-table">
          <thead>
            <tr>
              {data.headers.map((header) => (
                <th key={header}>{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.rows.map((row) => (
              <tr key={row.concept}>
                <td className="comparison-row-label">{row.concept}</td>
                {row.values.map((value, i) => (
                  <td key={i}>{value}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
