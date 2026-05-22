import { PERSONAL } from "../data";
import { useInView } from "../hooks";
import SectionLabel from "./SectionLabel";

const STATS = [
  ["Location",   PERSONAL.location],
  ["Focus",      "Systems Administration · Networking · Cloud"],
  ["Currently",  "Service Desk & AI Academy - CAPACITI"],
  ["Philosophy", "Knowing that you know nothing is knowing something."],
];

function StatCard({ label, value }) {
  return (
    <div style={{
      padding: "1rem 1.25rem",
      background: "var(--surface)",
      border: "1px solid var(--border)",
      borderLeft: "3px solid var(--green)",
      borderRadius: "0 4px 4px 0",
    }}>
      <span style={{
        fontFamily: "var(--mono)", fontSize: "0.72rem",
        color: "var(--green)", letterSpacing: 2, textTransform: "uppercase",
        display: "block", marginBottom: 4,
      }}>
        {label}
      </span>
      <span style={{ color: "var(--fg-muted)", fontSize: "0.9rem" }}>{value}</span>
    </div>
  );
}

export default function AboutSection() {
  const [ref, inView] = useInView();

  return (
    <section id="about" ref={ref} style={{
      padding: "clamp(4rem, 10vw, 8rem) clamp(1.25rem, 5vw, 3rem)",
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(30px)",
      transition: "opacity 0.7s ease, transform 0.7s ease",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel>01 / About</SectionLabel>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))",
          gap: "clamp(2rem, 5vw, 4rem)",
        }}>
          <div>
            <p style={{ color: "var(--fg-muted)", lineHeight: 1.8, marginBottom: "1.5rem", fontSize: "clamp(0.95rem, 2vw, 1.05rem)" }}>
              {PERSONAL.bio}
            </p>
            <p style={{ color: "var(--fg-muted)", lineHeight: 1.8, fontSize: "clamp(0.95rem, 2vw, 1.05rem)" }}>
              {PERSONAL.bio2}
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {STATS.map(([label, value]) => (
              <StatCard key={label} label={label} value={value} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
