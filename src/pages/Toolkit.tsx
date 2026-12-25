import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import AppLayout from "../layouts/AppLayout";
import GeneratorPanel from "../components/toolkit/GeneratorPanel";
import EmptyState from "../components/common/EmptyState";
import NotesViewer from "../components/toolkit/NotesViewer";
import PresentationViewer from "../components/toolkit/PresentationViewer";
import RoadmapViewer from "../components/toolkit/RoadmapViewer";
import ComparisonViewer from "../components/toolkit/ComparisonViewer";
import FormulasViewer from "../components/toolkit/FormulasViewer";
import MindmapViewer from "../components/toolkit/MindmapViewer";
import { generateTool, listResources, saveResource } from "../services/api";
import { useMaterialsStore } from "../store/materialsStore";
import { useMaterialSelection } from "../hooks/useMaterialSelection";
import { TOOLKIT_TYPES } from "../constants";
import { TOOL_GUARDS } from "../utils/validate";
import { getErrorMessage } from "../utils/errors";
import type {
  ToolType,
  NotesResult,
  PresentationSlide,
  RoadmapStage,
  ComparisonResult,
  FormulaSheet,
  MindmapResult,
} from "../types";

// One generic page for every toolkit type that's "generate structured JSON,
// then display it" — Flashcards and Quiz stay as their own pages since they
// need real interaction state (flip, score) beyond just rendering the result.
export default function Toolkit() {
  const { toolType } = useParams<{ toolType: string }>();
  const materials = useMaterialsStore((state) => state.materials);
  const { selectedIds, toggle } = useMaterialSelection();

  const [topic, setTopic] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<unknown>(null);
  const [savedId, setSavedId] = useState<string | undefined>();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");

  const meta = TOOLKIT_TYPES.find((t) => t.type === toolType);

  useEffect(() => {
    if (!meta) return;
    listResources().then(({ resources }) => {
      const saved = resources.find((item) => item.type === meta.type);
      if (saved) { setResult(saved.content); setSavedId(saved.id); }
    }).catch((error) => console.warn("Could not load saved resources:", error));
  }, [meta]);

  async function handleGenerate() {
    if (!meta) return;
    setIsGenerating(true);
    setResult(null);

    const activeMaterials = materials
      .filter((m) => selectedIds.includes(m.id))
      .map((m) => ({ name: m.name, parsedText: m.parsedText }));

    try {
      const data = await generateTool(
        { toolType: meta.type as ToolType, topic, activeMaterials },
        TOOL_GUARDS[meta.type as ToolType]
      );
      setResult(data);
      const { resource } = await saveResource(meta.type, data, savedId);
      setSavedId(resource.id);
      setDraft(JSON.stringify(data, null, 2));
    } catch (error) {
      console.error(error);
      toast.error(
        getErrorMessage(error, `Couldn't generate ${meta.label.toLowerCase()} — please try again.`)
      );
    } finally {
      setIsGenerating(false);
    }
  }

  function exportResult() {
    if (result == null || !meta) return;
    const blob = new Blob([JSON.stringify(result, null, 2)], { type: "application/json" });
    const href = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = href;
    anchor.download = `${meta.type}-study-resource.json`;
    anchor.click();
    URL.revokeObjectURL(href);
  }

  async function saveEdits() {
    if (!meta) return;
    try {
      const updated: unknown = JSON.parse(draft);
      const guard = TOOL_GUARDS[meta.type as ToolType];
      if (!guard || !guard(updated)) throw new Error("The edited content does not match this resource format.");
      setResult(updated);
      const { resource } = await saveResource(meta.type, updated, savedId);
      setSavedId(resource.id);
      setEditing(false);
      toast.success("Changes saved.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not save these edits.");
    }
  }

  if (!meta) {
    return (
      <AppLayout>
        <EmptyState>Unknown toolkit type — go back and pick one from the list.</EmptyState>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="toolkit-page">
        <aside className="chat-sidebar">
          <h3>{meta.label}</h3>
          <p className="toolkit-description">{meta.description}</p>
          <GeneratorPanel
            topic={topic}
            onTopicChange={setTopic}
            selectedMaterialIds={selectedIds}
            onToggleMaterial={toggle}
            onGenerate={handleGenerate}
            isGenerating={isGenerating}
            generateLabel={`Generate ${meta.label.toLowerCase()}`}
          />
        </aside>

        <div className="toolkit-main toolkit-main-wide">
          {!result && !isGenerating && (
            <EmptyState>Set a topic and/or pick materials, then generate.</EmptyState>
          )}
          {isGenerating && <EmptyState>Working on it…</EmptyState>}

          {result != null && (
            <div className="ai-card" style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <button type="button" onClick={() => { setDraft(JSON.stringify(result, null, 2)); setEditing((value) => !value); }}>
                {editing ? "Cancel edit" : "Edit resource"}
              </button>
              {editing && <button type="button" onClick={() => void saveEdits()}>Save changes</button>}
              <button type="button" onClick={exportResult}>Export JSON</button>
            </div>
          )}
          {editing && <textarea aria-label="Edit generated resource JSON" value={draft} onChange={(event) => setDraft(event.target.value)} rows={18} style={{ width: "100%", fontFamily: "monospace" }} />}

          {result != null && !editing && meta.type === "notes" && (
            <NotesViewer data={result as NotesResult} />
          )}
          {result != null && !editing && meta.type === "presentation" && (
            <PresentationViewer data={result as PresentationSlide[]} />
          )}
          {result != null && !editing && meta.type === "roadmap" && (
            <RoadmapViewer data={result as RoadmapStage[]} />
          )}
          {result != null && !editing && meta.type === "comparison" && (
            <ComparisonViewer data={result as ComparisonResult} />
          )}
          {result != null && !editing && meta.type === "formulas" && (
            <FormulasViewer data={result as FormulaSheet} />
          )}
          {result != null && !editing && meta.type === "mindmap" && (
            <MindmapViewer data={result as MindmapResult} />
          )}
        </div>
      </div>
    </AppLayout>
  );
}
