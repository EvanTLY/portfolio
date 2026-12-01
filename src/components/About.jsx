import { personalInfo } from "../data/personal";

export default function About() {
  return (
    <section
      id="about"
      className="section"
      aria-labelledby="about-title"
      style={{ backgroundColor: "var(--color-bg)" }}
    >
      <div className="container">
        <header className="section-header">
          <h2 id="about-title" className="section-title">
            About Me
          </h2>
          <p className="section-subtitle">Get to know me better</p>
        </header>

        <div
          style={{
            maxWidth: "800px",
            margin: "0 auto",
          }}
        >
          {/* Bio & Info */}
          <div style={{ textAlign: "center" }}>
            <div style={{ marginBottom: "var(--space-8)" }}>
              <p
                style={{
                  fontSize: "var(--text-lg)",
                  lineHeight: 1.8,
                  color: "var(--color-text-secondary)",
                  marginBottom: "var(--space-4)",
                }}
              >
                {personalInfo.bio.split("\n")[0].trim()}
              </p>
              <p
                style={{
                  fontSize: "var(--text-base)",
                  lineHeight: 1.8,
                  color: "var(--color-text-secondary)",
                }}
              >
                {personalInfo.bio.split("\n")[1].trim()}
              </p>
            </div>

            {/* Availability */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "var(--space-6)",
                marginBottom: "var(--space-8)",
                justifyItems: "center",
              }}
            >
              <div style={{ textAlign: "center" }}>
                <h4
                  style={{
                    fontSize: "var(--text-xs)",
                    fontWeight: "var(--font-semibold)",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    color: "var(--color-text-tertiary)",
                    marginBottom: "var(--space-2)",
                  }}
                >
                  Availability
                </h4>
                <p style={{ color: "var(--color-text-primary)" }}>
                  Open to opportunities
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "var(--space-4)",
                justifyContent: "center",
              }}
            >
              <a
                href="#contact"
                className="btn btn-outline"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <svg
                  className="icon-md"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                Contact Me
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
