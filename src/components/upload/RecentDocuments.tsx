import FileCard from "./FileCard";

interface RecentDocumentsProps {
  files: {
    id: string;
    name: string;
    size: string;
    date: string;
  }[];
  onSelect?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export default function RecentDocuments({ files, onSelect, onDelete }: RecentDocumentsProps) {
  return (
    <div className="recent-documents">
      <h2>Recent Documents</h2>

      {files.length === 0 ? (
        <p className="empty-text">No documents uploaded yet.</p>
      ) : (
        files.map((file) => (
          <FileCard
            key={file.id}
            fileName={file.name}
            fileSize={file.size}
            uploadDate={file.date}
            onOpen={onSelect ? () => onSelect(file.id) : undefined}
            onDelete={onDelete ? () => onDelete(file.id) : undefined}
          />
        ))
      )}
    </div>
  );
}
