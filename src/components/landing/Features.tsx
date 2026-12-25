import {
  FileText,
  Brain,
  BookOpen,
} from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: <FileText size={40} />,
      title: "Upload Documents",
      desc: "Analyze PDFs, DOCX, PPTX and more.",
    },
    {
      icon: <Brain size={40} />,
      title: "Gemini AI",
      desc: "Ask questions about your study material.",
    },
    {
      icon: <BookOpen size={40} />,
      title: "Study Tools",
      desc: "Flashcards, quizzes and summaries.",
    },
  ];

  return (
    <section
      id="features"
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "30px",
        flexWrap: "wrap",
        padding: "80px",
      }}
    >
      {features.map((item, index) => (
        <div
          key={index}
          style={{
            width: "300px",
            background: "#1e293b",
            padding: "30px",
            borderRadius: "15px",
          }}
        >
          {item.icon}

          <h2>{item.title}</h2>

          <p>{item.desc}</p>
        </div>
      ))}
    </section>
  );
}
