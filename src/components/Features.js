const features = [
  {
    icon: "/images/icon-6.png",
    category: "Core",
    title: "AI-Powered Marking",
    description:
      "Written, structured, and multiple-choice responses marked in seconds. Markr understands context, not just keywords.",
  },
  {
    icon: "/images/icon-7.png",
    category: "Core",
    title: "Curriculum-Aligned Creation",
    description:
      "Generate assessments mapped to Australian Curriculum standards. Filter by year level, subject, and learning area.",
  },
  {
    icon: "/images/icon-8.png",
    category: "Insights",
    title: "School-Wide Progress Tracking",
    description:
      "See performance trends across every year level and cohort in a single dashboard. Flag at-risk students early.",
  },
  {
    icon: "/images/icon-9.png",
    category: "Students",
    title: "Instant Student Feedback",
    description:
      "Every student receives personalised, constructive written feedback the moment their assessment is submitted.",
  },
  {
    icon: "/images/icon-10.png",
    category: "Compliance",
    title: "Secure & Privacy-First",
    description:
      "Built for Australian schools. Student data stays in Australia. Fully compliant with the Australian Privacy Act.",
  },
  {
    icon: "/images/icon-11.png",
    category: "Integrations",
    title: "LMS Integrations",
    description:
      "Connects with Google Classroom, Canvas, and Compass. Sync rosters, assignments, and results without double-handling.",
  },
];

export default function Features() {
  return (
    <section className="section-light">
      <div className="anchor" id="features"></div>
      <div className="section-container">
        <div className="capabilities-container">
          <div className="section-name text-center">Capabilities</div>
          <h2 className="section-heading text-center">
            Everything your school needs. Nothing you don&apos;t.
          </h2>
          <div className="text-large text-center">
            Markr was built with curriculum leaders, not just developers. Every feature solves a real problem in your
            school.
          </div>
        </div>

        <div className="capabilities-card-wrapper">
          {features.map((f, i) => (
            <div className="capabilities-card" key={i}>
              <div className="capabilities-card-section">
                <img alt="" src={f.icon} />
                <div className="capabilities-card-cat">{f.category}</div>
              </div>
              <h3 className="capabilities-card-title">{f.title}</h3>
              <div className="text-small">{f.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
