import { useState, useEffect } from "react";
import { personalInfo } from "../data/personal";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-100px 0px -66%", threshold: 0.1 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`header ${scrolled ? "scrolled" : ""}`}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "var(--header-height)",
        backgroundColor: scrolled
          ? "rgba(var(--color-surface), 0.95)"
          : "transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        borderBottom: scrolled ? "1px solid var(--color-border)" : "none",
        zIndex: "var(--z-fixed)",
        transition: "all var(--transition-base)",
      }}
    >
      <nav
        className="container"
        style={{
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
        aria-label="Main navigation"
      >
        <a
          href="#"
          className="logo"
          style={{
            fontSize: "var(--text-xl)",
            fontWeight: "var(--font-bold)",
            color: "var(--color-text-primary)",
            textDecoration: "none",
          }}
          aria-label={`${personalInfo.name} - Home`}
        >
          {personalInfo.name.split(" ")[0]}
        </a>

        <ul
          className="nav-links"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--space-8)",
            listStyle: "none",
          }}
          role="menubar"
        >
          {navLinks.map((link) => (
            <li key={link.href} role="none">
              <a
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
                role="menuitem"
                aria-current={
                  activeSection === link.href.replace("#", "")
                    ? "page"
                    : undefined
                }
                style={{
                  color:
                    activeSection === link.href.replace("#", "")
                      ? "var(--color-primary)"
                      : "var(--color-text-secondary)",
                  fontWeight:
                    activeSection === link.href.replace("#", "")
                      ? "var(--font-medium)"
                      : "var(--font-normal)",
                  fontSize: "var(--text-sm)",
                  textDecoration: "none",
                  transition: "color var(--transition-fast)",
                  position: "relative",
                }}
              >
                {link.label}
                {activeSection === link.href.replace("#", "") && (
                  <span
                    style={{
                      position: "absolute",
                      bottom: "-4px",
                      left: 0,
                      right: 0,
                      height: "2px",
                      backgroundColor: "var(--color-primary)",
                      borderRadius: "var(--radius-full)",
                    }}
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div
          className="nav-actions"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--space-4)",
          }}
        >
          <a
            href={personalInfo.resume}
            className="btn btn-primary btn-sm"
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: "none" }}
          >
            Resume
          </a>

          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            style={{
              display: "none",
              padding: "var(--space-2)",
              color: "var(--color-text-primary)",
            }}
          >
            {mobileMenuOpen ? (
              <svg
                className="icon-lg"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="icon-lg"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
          style={{
            position: "absolute",
            top: "var(--header-height)",
            left: 0,
            right: 0,
            backgroundColor: "var(--color-surface)",
            borderBottom: "1px solid var(--color-border)",
            padding: "var(--space-6) var(--space-4)",
            boxShadow: "var(--shadow-lg)",
            animation: "slideDown var(--transition-base) ease",
          }}
        >
          <ul
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "var(--space-4)",
            }}
          >
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href);
                  }}
                  style={{
                    display: "block",
                    padding: "var(--space-3) 0",
                    fontSize: "var(--text-lg)",
                    color: "var(--color-text-primary)",
                    textDecoration: "none",
                    borderBottom: "1px solid var(--color-border)",
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={personalInfo.resume}
                className="btn btn-primary"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "inline-flex", marginTop: "var(--space-4)" }}
              >
                Download Resume
              </a>
            </li>
          </ul>
        </div>
      )}

      <style jsx>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </header>
  );
}
