import { Link } from "react-router-dom";
import AppLayout from "../layouts/AppLayout";
import { TOOLKIT_TYPES } from "../constants";

export default function ToolkitHub() {
  return (
    <AppLayout>
      <h1 className="toolkit-hub-title">More study tools</h1>
      <p className="toolkit-hub-subtitle">
        Generate any of these from a topic, your uploaded materials, or both.
      </p>

      <div className="toolkit-hub-grid">
        {TOOLKIT_TYPES.map((tool) => (
          <Link key={tool.type} to={tool.route} className="toolkit-hub-card">
            <h3>{tool.label}</h3>
            <p>{tool.description}</p>
          </Link>
        ))}
      </div>
    </AppLayout>
  );
}
