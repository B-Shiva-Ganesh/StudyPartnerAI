import { FileText, Trash2 } from "lucide-react";

interface FileCardProps {
  fileName: string;
  fileSize: string;
  uploadDate: string;
  onOpen?: () => void;
  onDelete?: () => void;
}

export default function FileCard({
  fileName,
  fileSize,
  uploadDate,
  onOpen,
  onDelete,
}: FileCardProps) {
  return (
    <div
      className={`file-card${onOpen ? " file-card-clickable" : ""}`}
      onClick={onOpen}
      role={onOpen ? "button" : undefined}
    >
      <div className="file-card-left">
        <FileText size={28} />

        <div>
          <h3>{fileName}</h3>
          <p>
            {fileSize} • {uploadDate}
          </p>
        </div>
      </div>

      {onDelete && (
        <button
          className="delete-btn"
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
        >
          <Trash2 size={18} />
        </button>
      )}
    </div>
  );
}
