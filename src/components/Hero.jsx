import { personalInfo } from "../data/personal";

export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="hero"
      aria-labelledby="hero-title"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        paddingTop: "var(--header-height)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background decoration */}
      <div
        className="hero-bg"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          background: `
            radial-gradient(ellipse 80% 50% at 50% -20%, rgb(37 99 235 / 0.15), transparent),
            radial-gradient(ellipse 60% 40% at 80% 100%, rgb(14 165 233 / 0.1), transparent)
          `,
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div
          style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}
        >
          <h1
            id="hero-title"
            className="animate-slide-up"
            style={{
              fontSize: "clamp(var(--text-3xl), 6vw, var(--text-5xl))",
              fontWeight: "var(--font-bold)",
              lineHeight: 1.1,
              marginBottom: "var(--space-6)",
              color: "var(--color-text-primary)",
            }}
          >
            Hello, I'm {personalInfo.name}
          </h1>

          <p
            className="lead animate-slide-up"
            style={{
              fontSize: "clamp(var(--text-lg), 2.5vw, var(--text-xl))",
              maxWidth: "700px",
              margin: "0 auto var(--space-8)",
              color: "var(--color-text-secondary)",
              lineHeight: 1.7,
            }}
          >
            {personalInfo.tagline}
          </p>

          <div
            className="animate-slide-up"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "var(--space-4)",
              justifyContent: "center",
              marginBottom: "var(--space-12)",
            }}
          >
            <a
              href="#projects"
              className="btn btn-primary btn-lg"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              style={{ minWidth: "180px" }}
            >
              View Projects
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
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
            <button
              className="btn btn-secondary btn-lg"
              onClick={scrollToContact}
              style={{ minWidth: "180px" }}
            >
              Get In Touch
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
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
