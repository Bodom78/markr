import { useState } from "react";

const faqs = [
  {
    question: "How does Markr's AI marking actually work?",
    answer:
      "Markr uses large language models trained on assessment rubrics and curriculum standards to evaluate student responses. You define the marking criteria in plain language — for example, “award 2 marks for identifying both causes of the conflict” — and the AI applies those criteria consistently across every submission. Teachers can review, adjust, and override any mark before it's returned to students.",
  },
  {
    question: "Is Markr suitable for all year levels and subjects?",
    answer:
      "Yes. Markr supports Foundation through Year 12 across all key learning areas in the Australian Curriculum, including English, Mathematics, Science, HASS, The Arts, and Languages. Subject-specific rubric templates are available for each learning area.",
  },
  {
    question: "How does Markr protect student privacy?",
    answer:
      "All student data is stored on Australian servers and is fully compliant with the Australian Privacy Act 1988 and relevant state-based education privacy legislation. We never use student data to train our AI models. We offer Data Processing Agreements (DPAs) for schools and districts that require them.",
  },
  {
    question: "Can teachers customise the marking criteria?",
    answer:
      "Absolutely. Markr's rubric builder gives teachers full control over how each question is marked. You can define mark allocations, specify expected content, set acceptable alternative responses, and add notes about common misconceptions to watch for.",
  },
  {
    question: "What types of assessments does Markr support?",
    answer:
      "Markr handles multiple-choice, short answer, extended response, structured response, and creative writing assessments. We're actively developing support for maths equations, diagrams, and practical science assessments.",
  },
  {
    question: "How long does onboarding take?",
    answer:
      "Most schools are up and running within a week. Our onboarding team works with your IT coordinator and curriculum leaders to configure integrations, import class rosters, and run a live training session with teaching staff. Ongoing support is available by email and live chat.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className="section-light">
      <div className="anchor" id="faq"></div>
      <div className="section-container">
        <div className="faq-container">
          <div className="faq-left">
            <div className="section-name">FAQ</div>
            <h2 className="section-heading">Questions from school leaders.</h2>
            <div className="text-regular">
              Can&apos;t find what you&apos;re looking for?
              <br />
              Email us at{" "}
              <a className="page-link" href="#">
                hello@markr.com.au
              </a>
            </div>
          </div>

          <div className="faq-right">
            <div className="accordion">
              {faqs.map((faq, i) => (
                <div className="accordion-dropdown w-dropdown" key={i}>
                  <div
                    className={`accordion-toggle w-dropdown-toggle${openIndex === i ? " open" : ""}`}
                    onClick={() => toggle(i)}
                  >
                    <div
                      className={`accordion-icon w-icon-dropdown-toggle${openIndex === i ? " open" : ""}`}
                    ></div>
                    <div className="accordion-question">{faq.question}</div>
                  </div>
                  <nav
                    className={`accordion-answer w-dropdown-list${openIndex === i ? " open" : ""}`}
                  >
                    <div className="accordion-text">
                      <div className="text-regular">{faq.answer}</div>
                    </div>
                  </nav>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
