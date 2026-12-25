import { useEffect, useState } from "react";
import {
  FileText,
  Brain,
  NotebookPen,
  ClipboardList,
  BarChart3,
} from "lucide-react";

import StatCard from "./StatCard";
import { useMaterialsStore } from "../../store/materialsStore";
import { listResources } from "../../services/api";

export default function DashboardStats() {
  const documents = useMaterialsStore((state) => state.materials.length);
  const [stats, setStats] = useState({ notes: 0, flashcards: 0, quizzes: 0, progress: "0%" });
  useEffect(() => {
    listResources().then(({ resources }) => {
      const quizResults = resources.filter((item) => item.type === "quiz_result");
      const correct = quizResults.reduce((sum, item) => sum + Number((item.content as any)?.score || 0), 0);
      const possible = quizResults.reduce((sum, item) => sum + Number((item.content as any)?.total || 0), 0);
      setStats({
        notes: resources.filter((item) => item.type === "notes").length,
        flashcards: resources.filter((item) => item.type === "flashcards").reduce((sum, item) => sum + (Array.isArray(item.content) ? item.content.length : 0), 0),
        quizzes: quizResults.length,
        progress: possible ? `${Math.round((correct / possible) * 100)}%` : "0%",
      });
    }).catch((error) => console.warn("Could not load dashboard statistics:", error));
  }, []);
  return (
    <section className="dashboard-stats">

      <StatCard
        title="Documents"
        value={String(documents)}
        icon={<FileText size={28} />}
        color="#2563eb"
      />

      <StatCard
        title="Notes"
        value={String(stats.notes)}
        icon={<NotebookPen size={28} />}
        color="#16a34a"
      />

      <StatCard
        title="Flashcards"
        value={String(stats.flashcards)}
        icon={<Brain size={28} />}
        color="#9333ea"
      />

      <StatCard
        title="Quizzes"
        value={String(stats.quizzes)}
        icon={<ClipboardList size={28} />}
        color="#f97316"
      />

      <StatCard
        title="Progress"
        value={stats.progress}
        icon={<BarChart3 size={28} />}
        color="#06b6d4"
      />

    </section>
  );
}
