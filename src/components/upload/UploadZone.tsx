import { UploadCloud } from "lucide-react";
import { useRef } from "react";

interface UploadZoneProps {
  onFileSelect?: (file: File) => void;
}

export default function UploadZone({
  onFileSelect,
}: UploadZoneProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleBrowse() {
    fileInputRef.current?.click();
  }

  function handleFile(file: File | null) {
    if (!file) return;

    onFileSelect?.(file);
  }

  function handleInputChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    handleFile(e.target.files?.[0] ?? null);
  }

  function handleDrop(
    e: React.DragEvent<HTMLDivElement>
  ) {
    e.preventDefault();

    handleFile(e.dataTransfer.files?.[0] ?? null);
  }

  return (
    <div
      className="upload-zone"
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
    >
      <UploadCloud size={70} />

      <h2>Upload Study Material</h2>

      <p>
        Drag & Drop your files here
      </p>

      <p className="upload-small">
        PDF • DOCX • PPTX • XLSX • TXT
      </p>

      <button
        className="primary-btn"
        onClick={handleBrowse}
      >
        Browse Files
      </button>

      <input
        ref={fileInputRef}
        hidden
        type="file"
        accept=".pdf,.docx,.pptx,.xlsx,.txt"
        onChange={handleInputChange}
      />
    </div>
  );
}
