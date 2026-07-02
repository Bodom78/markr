import { useState } from "react";
import Image from "next/image";

export default function Hero() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null); // null | "success" | "error"

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <header className="section-light">
      <div className="anchor" id="home"></div>
      <div className="section-container">
        <div className="hero-container">
          <div className="hero-left">
            <div className="ai-badge">
              <img alt="" className="image" src="/images/icon-1.png" />
              <div className="ai-badge-text">AI-Powered Assessment Platform</div>
            </div>

            <h1 className="hero-heading">
              Assessment that works as hard as{" "}
              <span className="text-purple-400">your teachers</span>
            </h1>

            <div className="hero-device-image">
              <Image
                alt=""
                src="/images/dashboard.png"
                width={1440}
                height={900}
                sizes="100vw"
                style={{ width: "100%", height: "auto" }}
              />
            </div>

            <div className="text-large">
              Markr gives K–12 educators AI-powered tools to create, assign, and automatically mark assessments so
              they can spend more time teaching and less time scoring.
            </div>

            <div className="hero-form-block w-form">
              <form className="hero-form" onSubmit={handleSubmit}>
                <input
                  className="hero-email-input w-input"
                  name="email"
                  maxLength="256"
                  placeholder="principal@school.edu.au"
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <input
                  className="hero-form-button w-button"
                  type="submit"
                  value="Get early access"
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

              <div className="hero-text-tiny">No spam. Product news and updates only. Unsubscribe anytime.</div>
            </div>
          </div>

          <div className="hero-right">
            <Image
              alt=""
              src="/images/dashboard.png"
              width={1440}
              height={900}
              sizes="100vw"
              style={{ width: "100%", height: "auto" }}
              priority
            />
          </div>
        </div>
      </div>
    </header>
  );
}
