import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { StudyMaterial, MaterialAnalysisReport } from "../types";

export type { StudyMaterial, MaterialAnalysisReport };

interface MaterialsState {
  materials: StudyMaterial[];
  activeMaterialId: string | null;
  addMaterial: (material: StudyMaterial) => void;
  setAnalysisStatus: (id: string, status: StudyMaterial["analysisStatus"]) => void;
  setAnalysis: (id: string, analysis: MaterialAnalysisReport) => void;
  removeMaterial: (id: string) => void;
  setActiveMaterial: (id: string | null) => void;
  replaceMaterials: (materials: StudyMaterial[]) => void;
}

// Shared across pages so materials uploaded in Documents are immediately
// available as chat/toolkit context, without prop-drilling or refetching.
// activeMaterialId lives here too (not just local page state) so that
// "Open" on a Dashboard/RecentDocuments card can select a material and
// Documents.tsx picks it up on navigation, instead of always just showing
// the newest upload.
// Persisted to localStorage so materials survive a page refresh. base64Data
// (raw PDF binary) is deliberately excluded from persistence -- a couple of
// PDFs could exceed localStorage's quota -- parsedText and analysis (what
// Chat/Toolkit actually need) are kept.
export const useMaterialsStore = create<MaterialsState>()(
  persist(
    (set) => ({
      materials: [],
      activeMaterialId: null,

      addMaterial: (material) =>
        set((state) => ({
          materials: [material, ...state.materials],
          activeMaterialId: material.id,
        })),

      setAnalysisStatus: (id, status) =>
        set((state) => ({
          materials: state.materials.map((m) =>
            m.id === id ? { ...m, analysisStatus: status } : m
          ),
        })),

      setAnalysis: (id, analysis) =>
        set((state) => ({
          materials: state.materials.map((m) =>
            m.id === id ? { ...m, analysis, analysisStatus: "idle" as const } : m
          ),
        })),

      removeMaterial: (id) =>
        set((state) => ({
          materials: state.materials.filter((m) => m.id !== id),
          activeMaterialId: state.activeMaterialId === id ? null : state.activeMaterialId,
        })),

      setActiveMaterial: (id) => set({ activeMaterialId: id }),
      replaceMaterials: (materials) => set((state) => ({
        materials,
        activeMaterialId: state.activeMaterialId && materials.some((m) => m.id === state.activeMaterialId)
          ? state.activeMaterialId : materials[0]?.id ?? null,
      })),
    }),
    {
      name: "study-partner-materials",
      partialize: (state) => ({
        materials: state.materials.map(({ base64Data, ...rest }) => rest),
        activeMaterialId: state.activeMaterialId,
      }),
    }
  )
);
