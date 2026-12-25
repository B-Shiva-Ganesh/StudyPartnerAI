export default function Testimonials() {

  const testimonials = [
    {
      name: "Rahul",
      course: "Computer Science Student",
      review:
        "Study Partner AI helped me prepare for exams much faster."
    },
    {
      name: "Ananya",
      course: "Medical Student",
      review:
        "The quiz generator is amazing. I revise topics in minutes."
    },
    {
      name: "Karthik",
      course: "Engineering Student",
      review:
        "Uploading PDFs and chatting with them saves me hours every week."
    }
  ];

  return (
    <section className="section">

      <div className="container">

        <h2 className="section-title">
          What Students Say
        </h2>

        <div className="grid-3">

          {testimonials.map((item) => (

            <div className="card" key={item.name}>

              <h3>⭐⭐⭐⭐⭐</h3>

              <p>"{item.review}"</p>

              <h4>{item.name}</h4>

              <small>{item.course}</small>

            </div>

          ))}

        </div>

      </div>

    </section>
  );

}
