import { useState } from "react";

export default function Subscribe() {
  const [form, setForm] = useState({ email: "", role: "", school: "" });
  const [status, setStatus] = useState(null); // null | "success" | "error"

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="section-dark">
      <div className="anchor" id="subscribe"></div>
      <div className="section-container">
        <div className="subscribe-container">
          <div className="subscribe-left">
            <div className="section-name text-white">Stay informed</div>
            <h2 className="section-heading text-white">Be first to know when Markr launches.</h2>
            <div className="text-regular text-white">
              We&apos;re building Markr with a small group of forward-thinking schools. Join our mailing list for product
              updates, early access invitations, and resources for assessment leaders.
            </div>
            <div className="subscribe-list">
              <div className="subscribe-list-item">
                <img alt="" src="/images/icon-12.png" />
                <div className="text-regular text-white">Product roadmap updates</div>
              </div>
              <div className="subscribe-list-item">
                <img alt="" src="/images/icon-12.png" />
                <div className="text-regular text-white">Early access programme invitations</div>
              </div>
              <div className="subscribe-list-item">
                <img alt="" src="/images/icon-12.png" />
                <div className="text-regular text-white">Free assessment design resources</div>
              </div>
              <div className="subscribe-list-item">
                <img alt="" src="/images/icon-12.png" />
                <div className="text-regular text-white">Research on AI in K-12 education</div>
              </div>
            </div>
          </div>

          <div className="subscribe-right">
            <div className="subscribe-form-block w-form">
              <form className="subscribe-form" onSubmit={handleSubmit}>
                <div className="subscribe-form-field">
                  <label className="subscribe-form-label" htmlFor="email-2">Work email *</label>
                  <input
                    className="subscribe-form-textfield w-input"
                    id="email-2"
                    maxLength="256"
                    name="email"
                    placeholder="principal@school.edu.au"
                    required
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>
                <div className="subscribe-form-field">
                  <label className="subscribe-form-label" htmlFor="Role">Your role</label>
                  <input
                    className="subscribe-form-textfield w-input"
                    id="Role"
                    maxLength="256"
                    name="role"
                    placeholder="e.g. Deputy Principal"
                    type="text"
                    value={form.role}
                    onChange={handleChange}
                  />
                </div>
                <div className="subscribe-form-field">
                  <label className="subscribe-form-label" htmlFor="School">School name</label>
                  <input
                    className="subscribe-form-textfield w-input"
                    id="School"
                    maxLength="256"
                    name="school"
                    placeholder="e.g. Riverside Secondary College"
                    type="text"
                    value={form.school}
                    onChange={handleChange}
                  />
                </div>
                <input
                  className="subscribe-form-button w-button"
                  type="submit"
                  value="Subscribe to updates"
                />
              </form>

              {status === "success" && (
                <div className="form-success w-form-done" style={{ display: "block" }}>
                  <div className="text-small text-white text-center">Thank you! Your submission has been received!</div>
                </div>
              )}

              {status === "error" && (
                <div className="form-error w-form-fail" style={{ display: "block" }}>
                  <div className="text-small text-white text-center">
                    Oops! Something went wrong while submitting the form.
                  </div>
                </div>
              )}
            </div>

            <div className="form-fineprint">
              <div className="text-tiny text-white text-center">
                No spam. Unsubscribe anytime. We take privacy seriously.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
