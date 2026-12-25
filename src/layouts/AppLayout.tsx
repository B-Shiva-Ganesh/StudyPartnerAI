import type { ReactNode } from "react";
import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";

// Every logged-in page (Dashboard, Documents, Chat, Flashcards, Quiz) was
// repeating this exact Sidebar + Topbar shell. Centralized here so each
// page only needs to provide its own content.
export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-main">
        <Topbar />
        {children}
      </main>
    </div>
  );
}
