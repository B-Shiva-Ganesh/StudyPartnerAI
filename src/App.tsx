import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { Toaster } from "react-hot-toast";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Documents from "./pages/Documents";
import Chat from "./pages/Chat";
import Flashcards from "./pages/Flashcards";
import Quiz from "./pages/Quiz";
import ToolkitHub from "./pages/ToolkitHub";
import Toolkit from "./pages/Toolkit";
import ErrorBoundary from "./components/common/ErrorBoundary";
import { listDocuments } from "./services/api";
import { useMaterialsStore } from "./store/materialsStore";
import { formatFileSize } from "./utils/format";

export default function App() {
  const replaceMaterials = useMaterialsStore((state) => state.replaceMaterials);
  useEffect(() => {
    listDocuments().then(({ documents }) => replaceMaterials(documents.map((doc) => ({
      ...doc, sizeLabel: formatFileSize(doc.sizeBytes), base64Data: undefined,
      analysisStatus: "idle" as const,
    })))).catch((error) => console.warn("Could not load saved documents:", error));
  }, [replaceMaterials]);
  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{ style: { background: "#1e1e1e", color: "#fff" } }}
      />
      <ErrorBoundary>
        <Routes>
          <Route path="/" element={<Documents />} />
          <Route path="/home" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/documents" element={<Documents />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/flashcards" element={<Flashcards />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/toolkit" element={<ToolkitHub />} />
          <Route path="/toolkit/:toolType" element={<Toolkit />} />
        </Routes>
      </ErrorBoundary>
    </BrowserRouter>
  );
}
