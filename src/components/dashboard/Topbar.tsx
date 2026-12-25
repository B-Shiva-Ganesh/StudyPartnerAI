import {
  Search,
  Bell,
  MessageSquare,
  Settings,
  CircleUser,
} from "lucide-react";

export default function Topbar() {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search documents, notes, quizzes..."
          />
        </div>
      </div>

      <div className="topbar-right">
        <button className="icon-btn">
          <MessageSquare size={20} />
        </button>

        <button className="icon-btn">
          <Bell size={20} />
        </button>

        <button className="icon-btn">
          <Settings size={20} />
        </button>

        <div className="profile">
          <CircleUser size={32} />
          <div>
            <h4>Student</h4>
            <p>Free Plan</p>
          </div>
        </div>
      </div>
    </header>
  );
}
