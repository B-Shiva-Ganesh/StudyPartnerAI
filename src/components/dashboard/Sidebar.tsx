import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  MessageSquare,
  FileText,
  Brain,
  ListChecks,
  LayoutGrid,
  History,
  Settings,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";
import { NAV_ITEMS } from "../../constants";

const ICONS_BY_LABEL: Record<string, LucideIcon> = {
  Dashboard: LayoutDashboard,
  "AI Chat": MessageSquare,
  Documents: FileText,
  Flashcards: Brain,
  "Quiz Generator": ListChecks,
  "More Tools": LayoutGrid,
  History: History,
  Settings: Settings,
};

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="sidebar">
      <Link to="/" className="sidebar-logo">
        <GraduationCap size={32} />
        <h2>Study Partner AI</h2>
      </Link>

      <nav className="sidebar-nav">
        {NAV_ITEMS.map(({ label, path }) => {
          const Icon = ICONS_BY_LABEL[label] ?? FileText;

          if (!path) {
            return (
              <button key={label} className="sidebar-item sidebar-item-disabled" disabled>
                <Icon size={20} />
                <span>{label}</span>
                <span className="sidebar-soon">soon</span>
              </button>
            );
          }

          // /toolkit/:toolType pages should still show "More Tools" as active
          const isActive =
            location.pathname === path || (path !== "/" && location.pathname.startsWith(path + "/"));

          return (
            <Link key={label} to={path} className={`sidebar-item ${isActive ? "active" : ""}`}>
              <Icon size={20} />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
