import { PERSONAL } from "../data";
import { useInView } from "../hooks";
import SectionLabel from "./SectionLabel";

const LINKS = [
  { label: "Email",     value: PERSONAL.email,               href: `mailto:${PERSONAL.email}` },
  { label: "GitHub",    value: PERSONAL.github,              href: `https://github.com/${PERSONAL.github}` },
  { label: "LinkedIn",  value: PERSONAL.linkedin,            href: `https://linkedin.com/in/${PERSONAL.linkedin}` },
];

function ContactLink({ label, value, href }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" style={{
      display: "flex", alignItems: "center", gap: "1.25rem",
      padding: "1rem 1.25rem",
      background: "var(--surface)", border: "1px solid var(--border)",
      borderRadius: 6, textDecoration: "none",
      transition: "border-color 0.2s",
    }}
      onMouseOver={e => e.currentTarget.style.borderColor = "var(--green)"}
      onMouseOut={e => e.currentTarget.style.borderColor = "var(--border)"}
    >
      <span style={{
        fontFamily: "var(--mono)", fontSize: "0.7rem", color: "var(--green)",
        letterSpacing: 2, textTransform: "uppercase", minWidth: 60,
      }}>
        {label}
      </span>
      <span style={{ color: "var(--fg-muted)", fontSize: "0.88rem" }}>{value}</span>
    </a>
  );
}

export default function ContactSection() {
  const [ref, inView] = useInView();

  return (
    <section id="contact" ref={ref} style={{
      padding: "clamp(4rem, 10vw, 8rem) clamp(1.25rem, 5vw, 3rem)",
      background: "var(--surface-alt)",
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(30px)",
      transition: "opacity 0.7s ease, transform 0.7s ease",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel>04 / Contact</SectionLabel>
        <div style={{ maxWidth: 560 }}>
          <h2 style={{
            fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
            fontFamily: "var(--display)", fontWeight: 700, color: "var(--fg)",
            marginBottom: "1rem", lineHeight: 1.2,
          }}>
            Let's build<br />
            <span style={{ color: "var(--green)" }}>something reliable.</span>
          </h2>
          <p style={{ color: "var(--fg-muted)", lineHeight: 1.7, marginBottom: "2.5rem", fontSize: "0.95rem" }}>
            Open to roles in backend development, systems engineering, or DevOps. If you need someone who thinks in pipelines and cares about the plumbing — let's talk.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {LINKS.map(link => (
              <ContactLink key={link.label} {...link} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}