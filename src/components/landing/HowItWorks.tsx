import { Upload, Brain, GraduationCap } from "lucide-react";

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      style={{
        background: "#0f172a",
        color: "white",
        padding: "80px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontSize: "2.5rem",
            marginBottom: "15px",
          }}
        >
          How Study Partner AI Works
        </h2>

        <p
          style={{
            color: "#94a3b8",
            marginBottom: "60px",
            fontSize: "1.1rem",
          }}
        >
          Upload your study materials and let Gemini AI transform the way you
          learn.
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "30px",
            flexWrap: "wrap",
          }}
        >
          {/* Step 1 */}
          <div
            style={{
              flex: "1",
              minWidth: "250px",
              background: "#1e293b",
              padding: "30px",
              borderRadius: "16px",
            }}
          >
            <Upload size={50} color="#3b82f6" />

            <h3 style={{ marginTop: "20px" }}>
              1. Upload Documents
            </h3>

            <p style={{ color: "#cbd5e1" }}>
              Upload PDFs, DOCX, PPTX or Excel files securely.
            </p>
          </div>

          {/* Step 2 */}
          <div
            style={{
              flex: "1",
              minWidth: "250px",
              background: "#1e293b",
              padding: "30px",
              borderRadius: "16px",
            }}
          >
            <Brain size={50} color="#8b5cf6" />

            <h3 style={{ marginTop: "20px" }}>
              2. Gemini AI Analyzes
            </h3>

            <p style={{ color: "#cbd5e1" }}>
              Our AI understands your study material and extracts key concepts.
            </p>
          </div>

          {/* Step 3 */}
          <div
            style={{
              flex: "1",
              minWidth: "250px",
              background: "#1e293b",
              padding: "30px",
              borderRadius: "16px",
            }}
          >
            <GraduationCap size={50} color="#22c55e" />

            <h3 style={{ marginTop: "20px" }}>
              3. Learn Smarter
            </h3>

            <p style={{ color: "#cbd5e1" }}>
              Chat with your notes, generate quizzes, flashcards and summaries.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
