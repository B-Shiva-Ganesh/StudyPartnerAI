import { Link } from "react-router-dom";

export default function UploadCard() {
  return (
    <div className="ai-card upload-card">
      <h3>Quick upload</h3>
      <p>Add a new PDF, DOCX, PPTX, XLSX, or TXT file for instant AI analysis.</p>
      <Link to="/documents" className="card-link-btn">
        Go to Documents
      </Link>
    </div>
  );
}
