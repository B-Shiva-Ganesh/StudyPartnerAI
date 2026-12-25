import type { RoadmapStage } from "../../types";

export default function RoadmapViewer({ data }: { data: RoadmapStage[] }) {
  return (
    <div className="roadmap-viewer">
      {data.map((stage, i) => (
        <div className="roadmap-stage" key={stage.stage}>
          <div className="roadmap-stage-marker">{i + 1}</div>
          <div className="roadmap-stage-body">
            <p className="roadmap-stage-label">{stage.stage}</p>
            <h3>{stage.title}</h3>
            <p>{stage.description}</p>

            {stage.keyConcepts.length > 0 && (
              <div className="roadmap-tags">
                {stage.keyConcepts.map((concept) => (
                  <span className="tag" key={concept}>
                    {concept}
                  </span>
                ))}
              </div>
            )}

            {stage.recommendedResources.length > 0 && (
              <ul className="roadmap-resources">
                {stage.recommendedResources.map((resource) => (
                  <li key={resource}>{resource}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
