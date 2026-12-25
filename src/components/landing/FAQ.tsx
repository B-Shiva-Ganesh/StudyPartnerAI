export default function FAQ() {

  const faqs = [

    {
      q: "Which file formats are supported?",
      a: "PDF, DOCX, PPTX and XLSX."
    },

    {
      q: "Which AI model does Study Partner AI use?",
      a: "Google Gemini."
    },

    {
      q: "Can I generate quizzes?",
      a: "Yes. Study Partner AI creates quizzes automatically."
    },

    {
      q: "Is my uploaded data secure?",
      a: "Yes. Files are processed securely."
    }

  ];

  return (

    <section className="section">

      <div className="container">

        <h2 className="section-title">
          Frequently Asked Questions
        </h2>

        {faqs.map((item) => (

          <div className="faq-item" key={item.q}>

            <h3>{item.q}</h3>

            <p>{item.a}</p>

          </div>

        ))}

      </div>

    </section>

  );

}
