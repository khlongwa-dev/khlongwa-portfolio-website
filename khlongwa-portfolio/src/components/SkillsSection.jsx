import { SKILLS } from "../data";
import { useInView } from "../hooks";
import SectionLabel from "./SectionLabel";

function SkillCard({ group, index, inView }) {
  return (
    <div style={{
      padding: "1.5rem",
      background: "var(--surface)",
      border: "1px solid var(--border)",
      borderRadius: 6,
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(20px)",
      transition: `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`,
    }}>
      <div style={{
        fontFamily: "var(--mono)", fontSize: "0.7rem", color: "var(--amber)",
        letterSpacing: 3, textTransform: "uppercase",
        marginBottom: "1rem", paddingBottom: "0.75rem",
        borderBottom: "1px solid var(--border)",
      }}>
        {group.category}
      </div>
      <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        {group.items.map(item => (
          <li key={item} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ color: "var(--green)", fontFamily: "var(--mono)", fontSize: "0.75rem" }}>›</span>
            <span style={{ color: "var(--fg-muted)", fontSize: "0.88rem" }}>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SkillsSection() {
  const [ref, inView] = useInView();

  return (
    <section id="skills" ref={ref} style={{
      padding: "clamp(4rem, 10vw, 8rem) clamp(1.25rem, 5vw, 3rem)",
      background: "var(--surface-alt)",
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(30px)",
      transition: "opacity 0.7s ease, transform 0.7s ease",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel>02 / Skills</SectionLabel>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 200px), 1fr))",
          gap: "1.25rem",
        }}>
          {SKILLS.map((group, i) => (
            <SkillCard key={group.category} group={group} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
