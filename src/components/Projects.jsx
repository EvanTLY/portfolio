import { useMemo, useEffect, useState } from "react";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section
      id="projects"
      className="section"
      aria-labelledby="projects-title"
      style={{ backgroundColor: "var(--color-bg-secondary)" }}
    >
      <div className="container">
        <header className="section-header">
          <h2 id="projects-title" className="section-title">
            Projects
          </h2>
        </header>

        <div className="grid grid-3" style={{ gap: "var(--space-6)" }}>
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              featured={false}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, featured, index }) {
  const [visible, setVisible] = useState(false);
  const [showAllTech, setShowAllTech] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), index * 100);
    return () => clearTimeout(timer);
  }, [index]);

  const maxTech = featured ? 8 : 5;
  const showAll = showAllTech || project.techStack.length <= maxTech;

  return (
    <article
      className="card"
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: "opacity 0.4s ease, transform 0.4s ease",
      }}
    >
      {/* Project Content */}
      <div
        style={{
          padding: "var(--space-6)",
          display: "flex",
          flexDirection: "column",
          flex: 1,
        }}
      >
        <h3
          style={{
            fontSize: featured ? "var(--text-xl)" : "var(--text-lg)",
            fontWeight: "var(--font-bold)",
            marginBottom: "var(--space-3)",
            color: "var(--color-text-primary)",
          }}
        >
          {project.title}
        </h3>

        <p
          style={{
            color: "var(--color-text-secondary)",
            fontSize: featured ? "var(--text-base)" : "var(--text-sm)",
            lineHeight: 1.6,
            marginBottom: "var(--space-4)",
            flex: 1,
          }}
        >
          {project.description}
        </p>

        {/* Tech Stack */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "var(--space-2)",
            marginBottom: "var(--space-4)",
          }}
        >
          {project.techStack
            .slice(0, showAll ? project.techStack.length : maxTech)
            .map((tech) => (
              <span
                key={tech}
                className="badge"
                style={{
                  fontSize: "var(--text-xs)",
                  backgroundColor: "rgb(37 99 235 / 0.1)",
                  color: "var(--color-primary)",
                }}
              >
                {tech}
              </span>
            ))}
          {project.techStack.length > maxTech && (
            <span
              className="badge"
              style={{
                fontSize: "var(--text-xs)",
                cursor: "pointer",
                textDecoration: "underline",
                textDecorationColor: "var(--color-primary)",
              }}
              onClick={() => setShowAllTech(!showAllTech)}
            >
              {showAllTech
                ? "Show less"
                : `+${project.techStack.length - maxTech} more`}
            </span>
          )}
        </div>

        {/* Links */}
        <div
          style={{
            display: "flex",
            gap: "var(--space-3)",
            paddingTop: "var(--space-4)",
            borderTop: "1px solid var(--color-border)",
          }}
        >
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
              style={{ flex: 1, justifyContent: "center" }}
            >
              View on GitHub
              <svg
                className="icon-sm"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
