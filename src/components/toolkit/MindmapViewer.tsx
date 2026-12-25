import type { MindmapResult } from "../../types";

// No graph/diagram library is installed in this project, so rather than
// fake a node-link visualization, this groups nodes by importance (main /
// sub / detail) and spells out each relationship as text. Honest and
// readable over a half-working canvas drawing.
export default function MindmapViewer({ data }: { data: MindmapResult }) {
  const mainNodes = data.nodes.filter((n) => n.type === "main");
  const subNodes = data.nodes.filter((n) => n.type === "sub");
  const detailNodes = data.nodes.filter((n) => n.type === "detail");

  function linksFrom(nodeId: string) {
    return data.links.filter((l) => l.source === nodeId);
  }

  function labelFor(id: string) {
    return data.nodes.find((n) => n.id === id)?.label ?? id;
  }

  return (
    <div className="mindmap-viewer">
      {mainNodes.map((node) => (
        <div className="mindmap-branch" key={node.id}>
          <h2 className="mindmap-main">{node.label}</h2>
          {linksFrom(node.id).map((link) => (
            <p className="mindmap-relationship" key={`${link.source}-${link.target}`}>
              {link.relationship} → <strong>{labelFor(link.target)}</strong>
            </p>
          ))}
        </div>
      ))}

      {subNodes.length > 0 && (
        <div className="ai-card">
          <h3>Sub-topics</h3>
          <ul className="concept-list">
            {subNodes.map((node) => (
              <li key={node.id}>
                <strong>{node.label}</strong>
                {linksFrom(node.id).map((link) => (
                  <span key={link.target}>
                    {" "}
                    — {link.relationship} {labelFor(link.target)}
                  </span>
                ))}
              </li>
            ))}
          </ul>
        </div>
      )}

      {detailNodes.length > 0 && (
        <div className="ai-card">
          <h3>Details</h3>
          <ul>
            {detailNodes.map((node) => (
              <li key={node.id}>{node.label}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
