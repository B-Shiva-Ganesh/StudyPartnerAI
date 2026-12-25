import { Link } from "react-router-dom";

export default function QuickActions() {
  return (
    <div className="ai-card quick-actions">
      <h3>Quick actions</h3>
      <div className="quick-actions-buttons">
        <Link to="/documents" className="card-link-btn">
          Upload &amp; analyze
        </Link>
        <Link to="/chat" className="card-link-btn">
          Ask the tutor
        </Link>
        <Link to="/quiz" className="card-link-btn">
          Take a quiz
        </Link>
        <Link to="/flashcards" className="card-link-btn">
          Study flashcards
        </Link>
      </div>
      <p className="empty-text">Notes, roadmaps, and more are under "More Tools" in the sidebar.</p>
    </div>
  );
}
