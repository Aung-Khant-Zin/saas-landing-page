const testimonials = [
  {
    quote:
      "FlowTask helped us cut our weekly status meeting in half and still feel more aligned.",
    author: "Sarah Chen",
    role: "Product Director, Northwind",
  },
  {
    quote:
      "The automation recipes removed hours of busywork for our operations pod.",
    author: "Miguel Ortega",
    role: "Operations Lead, Apex Labs",
  },
  {
    quote:
      "Our executives finally have a live view of progress without pinging the team.",
    author: "Priya Natarajan",
    role: "CTO, Altitude",
  },
];

function Testimonials() {
  return (
    <section
      className="section testimonials"
      id="testimonials"
      data-reveal
    >
      <div className="section__header">
        <p className="eyebrow">Loved by product teams</p>
        <h2>Deliver results faster</h2>
      </div>
      <div className="testimonial-grid">
        {testimonials.map((testimonial) => (
          <article key={testimonial.author} className="testimonial-card">
            <p className="quote">“{testimonial.quote}”</p>
            <p className="author">{testimonial.author}</p>
            <p className="role">{testimonial.role}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
