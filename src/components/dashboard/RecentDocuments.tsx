import { useNavigate } from "react-router-dom";
import {
  FileText,
  Presentation,
  FileSpreadsheet,
  FilePenLine,
  type LucideIcon,
} from "lucide-react";
import { useMaterialsStore } from "../../store/materialsStore";
import { formatDate } from "../../utils/format";

const ICON_BY_TYPE: Record<string, LucideIcon> = {
  pdf: FileText,
  pptx: Presentation,
  xlsx: FileSpreadsheet,
  docx: FilePenLine,
};

export default function RecentDocuments() {
  const materials = useMaterialsStore((state) => state.materials);
  const setActiveMaterial = useMaterialsStore((state) => state.setActiveMaterial);
  const navigate = useNavigate();

  function openMaterial(id: string) {
    setActiveMaterial(id);
    navigate("/documents");
  }

  return (
    <section className="recent-documents">
      <div className="section-header">
        <h2>Recent Documents</h2>
        <button onClick={() => navigate("/documents")}>View All</button>
      </div>

      {materials.length === 0 ? (
        <p className="empty-text">No documents uploaded yet — head to Documents to add one.</p>
      ) : (
        <div className="document-list">
          {materials.slice(0, 5).map((doc) => {
            const Icon = ICON_BY_TYPE[doc.type] ?? FileText;
            return (
              <div className="document-card" key={doc.id}>
                <div className="doc-icon">
                  <Icon size={20} />
                </div>

                <div className="doc-info">
                  <h4>{doc.name}</h4>
                  <p>
                    {doc.type.toUpperCase()} • {formatDate(doc.uploadedAt)}
                  </p>
                </div>

                <button className="open-btn" onClick={() => openMaterial(doc.id)}>
                  Open
                </button>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
