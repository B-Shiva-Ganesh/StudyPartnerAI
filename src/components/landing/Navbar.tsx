import { BrainCircuit } from "lucide-react";
import { Link } from "react-router-dom";

const navLinkStyle = {
  color: "#ddd",
  textDecoration: "none",
  cursor: "pointer",
};

export default function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 60px",
        borderBottom: "1px solid #222",
        background: "#0f172a",
      }}
    >
      <Link
        to="/home"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          textDecoration: "none",
        }}
      >
        <BrainCircuit size={32} color="#38bdf8" />

        <h2
          style={{
            color: "white",
            margin: 0,
          }}
        >
          Study Partner AI
        </h2>
      </Link>

      <div
        style={{
          display: "flex",
          gap: "30px",
          color: "#ddd",
          fontWeight: 500,
        }}
      >
        <Link to="/home" style={navLinkStyle}>
          Home
        </Link>
        <a href="#features" style={navLinkStyle}>
          Features
        </a>
        <a href="#how-it-works" style={navLinkStyle}>
          About
        </a>
        <a href="#footer" style={navLinkStyle}>
          Contact
        </a>
      </div>
    </nav>
  );
}
