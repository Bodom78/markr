export default function About() {
  return (
    <section className="section-dark">
      <div className="anchor" id="about"></div>
      <div className="section-container">
        <div className="about-container">
          <div className="about-left">
            <div className="section-name text-white">How it works</div>
            <h2 className="section-heading text-white">
              From question to grade in minutes, not hours.
            </h2>
            <div className="text-regular text-white">
              Markr handles the full assessment lifecycle so teachers get time back and principals get visibility
              they&apos;ve never had before.
            </div>
          </div>
          <div className="about-right">
            <div className="about-card-wrapper">
              <div className="about-card">
                <div className="about-card-name">
                  <div className="about-card-number">01</div>
                  <img alt="" src="/images/icon-3.png" />
                </div>
                <h3 className="about-card-title">Create your assessment</h3>
                <div className="text-small">
                  Build assessments from scratch or use AI-generated questions aligned to your curriculum. Set marking
                  rubrics in plain language.
                </div>
              </div>

              <div className="about-card">
                <div className="about-card-name">
                  <div className="about-card-number">02</div>
                  <img alt="" src="/images/icon-4.png" />
                </div>
                <div className="heading-3">
                  <p className="assign-to-your-class">Assign to your class</p>
                </div>
                <div className="text-small">
                  Distribute to individual students or whole year groups. Set due dates, time limits, and
                  accessibility options.
                </div>
              </div>

              <div className="about-card">
                <div className="about-card-name">
                  <div className="about-card-number">03</div>
                  <img alt="" src="/images/icon-5.png" />
                </div>
                <div className="heading-3">
                  <p className="ai-marks-instantly">AI marks instantly</p>
                </div>
                <div className="text-small">
                  Markr analyses each response against your rubric, assigns scores, and writes personalised feedback
                  for every student.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
