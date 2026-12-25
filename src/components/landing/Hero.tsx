import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      style={{
        textAlign: "center",
        padding: "100px 20px",
      }}
    >
      <h1
        style={{
          fontSize: "64px",
          marginBottom: "20px",
        }}
      >
        Study Smarter with AI
      </h1>

      <p
        style={{
          fontSize: "22px",
          color: "#aaa",
          maxWidth: "700px",
          margin: "auto",
        }}
      >
        Upload PDFs, create quizzes, summarize notes,
        generate flashcards, and learn faster using Gemini AI.
      </p>

      <Link
        to="/documents"
        style={{
          display: "inline-block",
          marginTop: "40px",
          padding: "15px 35px",
          fontSize: "18px",
          borderRadius: "10px",
          border: "none",
          cursor: "pointer",
          background: "#3b82f6",
          color: "white",
          textDecoration: "none",
        }}
      >
        Get Started
      </Link>
    </motion.section>
  );
}
