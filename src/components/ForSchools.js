const testimonials = [
  {
    quote:
      "We piloted Markr across three year levels last term. Teachers reported saving an average of four hours per assessment cycle. That's real time back in the classroom.",
    initials: "CM",
    name: "Dr. Catherine Mwangi",
    role: "Principal · Northside Grammar, VIC",
  },
  {
    quote:
      "The curriculum alignment feature is exceptional. I can generate a complete unit assessment in ten minutes and know it's hitting the right standards. It's changed how I plan.",
    initials: "JO",
    name: "James Okafor",
    role: "Head of Curriculum · Riverside Secondary College, NSW",
  },
  {
    quote:
      "What surprised me most was the quality of the feedback Markr writes for students. It's thoughtful, specific, and constructive. Better than what most teachers have time to write.",
    initials: "SB",
    name: "Sarah Beaumont",
    role: "Deputy Principal · St. Agnes Catholic School, QLD",
  },
];

export default function ForSchools() {
  return (
    <section className="section-dark">
      <div className="anchor" id="for-schools"></div>
      <div className="section-container">
        <div className="trust-container">
          <div className="section-name text-white text-center">From school leaders</div>
          <h2 className="section-heading text-white text-center">
            Trusted by principals who&apos;ve tried everything else.
          </h2>
        </div>

        <div className="trust-card-wrapper">
          {testimonials.map((t, i) => (
            <div className="trust-card" key={i}>
              <img alt="" src="/images/stars.png" />
              <div className="text-small">“{t.quote}”</div>
              <div className="trust-sig-wrapper">
                <div className="trust-sig-container">
                  <div className="trust-sig">
                    <div className="trust-badge">
                      <p className="trust-initials">{t.initials}</p>
                    </div>
                    <div className="trust-user">
                      <p className="trust-name">{t.name}</p>
                      <div className="text-tiny">{t.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
