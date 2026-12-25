import { useState } from "react";
import toast from "react-hot-toast";
import AppLayout from "../layouts/AppLayout";
import UploadZone from "../components/upload/UploadZone";
import UploadProgress from "../components/upload/UploadProgress";
import FileCard from "../components/upload/FileCard";
import RecentDocuments from "../components/upload/RecentDocuments";
import AIResults from "../components/ai/AIResults";
import { uploadDocument, analyzeMaterial, deleteDocument } from "../services/api";
import { SUPPORTED_FILE_TYPES, MAX_UPLOAD_MB } from "../constants";
import { useMaterialsStore } from "../store/materialsStore";
import { formatFileSize, formatDateTime, formatDate, getFileExtension } from "../utils/format";

export default function Documents() {
  const materials = useMaterialsStore((state) => state.materials);
  const activeMaterialId = useMaterialsStore((state) => state.activeMaterialId);
  const addMaterial = useMaterialsStore((state) => state.addMaterial);
  const setAnalysisStatus = useMaterialsStore((state) => state.setAnalysisStatus);
  const setAnalysis = useMaterialsStore((state) => state.setAnalysis);
  const setActiveMaterial = useMaterialsStore((state) => state.setActiveMaterial);
  const removeMaterial = useMaterialsStore((state) => state.removeMaterial);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);

  async function handleFile(file: File) {
    const type = getFileExtension(file.name);

    if (!(SUPPORTED_FILE_TYPES as readonly string[]).includes(type)) {
      toast.error(`".${type || "?"}" files aren't supported. Use PDF, DOCX, PPTX, XLSX or TXT.`);
      return;
    }
    if (file.size > MAX_UPLOAD_MB * 1024 * 1024) {
      toast.error(`"${file.name}" is larger than ${MAX_UPLOAD_MB} MB. Try a smaller file.`);
      return;
    }

    setSelectedFile(file);
    setProgress(0);
    setIsUploading(true);

    const id = `${Date.now()}-${file.name}`;

    try {
      const result = await uploadDocument(file, setProgress, id);
      // PDFs are also sent to Gemini directly (it can read figures/formulas the
      // text extraction loses), so keep their data; other types are text-only.
      const base64Data = type === "pdf" ? result.base64Data : undefined;

      if (!result.text && type !== "pdf") {
        setIsUploading(false);
        toast.error(`No readable text was found in "${file.name}".`);
        return;
      }

      // addMaterial also marks this material active in the store.
      addMaterial({
        id,
        name: file.name,
        type,
        sizeLabel: formatFileSize(file.size),
        uploadedAt: new Date().toISOString(),
        parsedText: result.text,
        base64Data,
        analysis: null,
        analysisStatus: "loading",
      });
      setIsUploading(false);

      try {
        const report = await analyzeMaterial({
          fileName: file.name,
          fileType: type,
          textContent: result.text,
          base64Data,
          documentId: id,
        });
        setAnalysis(id, report);
      } catch (analysisError) {
        console.error(analysisError);
        setAnalysisStatus(id, "error");
        const message =
          analysisError instanceof Error ? analysisError.message : "AI analysis failed.";
        toast.error(`${message} Extracted text is still available.`);
      }
    } catch (error) {
      console.error(error);
      setIsUploading(false);
      const message = error instanceof Error ? error.message : "Upload failed.";
      toast.error(message);
    }
  }

  const activeMaterial =
    materials.find((m) => m.id === activeMaterialId) ?? materials[0] ?? null;

  return (
    <AppLayout>
      <UploadZone onFileSelect={handleFile} />

      {isUploading && selectedFile && (
        <UploadProgress fileName={selectedFile.name} progress={progress} />
      )}

      {activeMaterial && (
        <>
          <FileCard
            fileName={activeMaterial.name}
            fileSize={activeMaterial.sizeLabel}
            uploadDate={formatDateTime(activeMaterial.uploadedAt)}
            onDelete={() => {
              void deleteDocument(activeMaterial.id).catch((error) => toast.error(error.message));
              removeMaterial(activeMaterial.id);
              toast.success(`Removed "${activeMaterial.name}".`);
            }}
          />
          <AIResults
            text={activeMaterial.parsedText}
            analysis={activeMaterial.analysis}
            status={activeMaterial.analysisStatus}
          />
        </>
      )}

      <RecentDocuments
        files={materials.map((m) => ({
          id: m.id,
          name: m.name,
          size: m.sizeLabel,
          date: formatDate(m.uploadedAt),
        }))}
        onSelect={(id) => setActiveMaterial(id)}
        onDelete={(id) => {
          const material = materials.find((m) => m.id === id);
          void deleteDocument(id).catch((error) => toast.error(error.message));
          removeMaterial(id);
          if (material) toast.success(`Removed "${material.name}".`);
        }}
      />
    </AppLayout>
  );
}
