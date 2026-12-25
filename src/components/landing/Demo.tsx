import { Sparkles } from "lucide-react";

export default function Demo() {
  return (
    <section className="section">
      <div className="container">

        <h2 className="section-title">AI Demo</h2>

        <p className="section-subtitle">
          Experience how Study Partner AI helps you understand your study
          material in seconds.
        </p>

        <div className="demo-box">

          <div className="chat-user">
            👤 <strong>You:</strong> Summarize Chapter 5 of Operating Systems.
          </div>

          <div className="chat-ai">
            <Sparkles size={22} />

            <p>
              <strong>Study Partner AI:</strong>
            </p>

            <ul>
              <li>✔ CPU Scheduling</li>
              <li>✔ Deadlock Prevention</li>
              <li>✔ Memory Management</li>
              <li>✔ Generated 10 Quiz Questions</li>
              <li>✔ Created Flashcards</li>
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
}
