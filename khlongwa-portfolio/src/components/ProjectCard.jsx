import { useState } from "react";
import { useInView } from "../hooks";

export default function ProjectCard({ project, index }) {
  const [ref, inView] = useInView(0.1);
  const [hovered, setHovered] = useState(false);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative", overflow: "hidden",
        background: "var(--surface)",
        border: `1px solid ${hovered ? "var(--green)" : "var(--border)"}`,
        borderRadius: 8, padding: "2rem", cursor: "default",
        display: "flex", flexDirection: "column",
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(40px)",
        transition: `opacity 0.6s ease ${index * 0.15}s, transform 0.6s ease ${index * 0.15}s, border-color 0.25s ease`,
      }}
    >
      {/* Top glow sweep on hover */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 2,
        background: hovered ? "linear-gradient(90deg, transparent, var(--green), transparent)" : "transparent",
        transition: "background 0.3s ease",
      }} />

      {/* Header row */}
      <div style={{
        fontFamily: "var(--mono)", fontSize: "0.72rem", color: "var(--green)",
        letterSpacing: 3, marginBottom: "1.25rem",
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <span>PROJECT_{project.id}</span>
        <span style={{
          padding: "2px 10px", border: "1px solid var(--green)",
          borderRadius: 2, fontSize: "0.65rem", color: "var(--green)", letterSpacing: 2,
        }}>
          ● LIVE
        </span>
      </div>

      <h3 style={{
        margin: "0 0 0.75rem",
        fontSize: "clamp(1.1rem, 2.5vw, 1.35rem)",
        color: "var(--fg)", fontFamily: "var(--display)", fontWeight: 700,
      }}>
        {project.title}
      </h3>

      <p style={{ color: "var(--fg-muted)", lineHeight: 1.7, fontSize: "0.9rem", margin: "0 0 1.5rem", flexGrow: 1 }}>
        {project.description}
      </p>

      {/* Tags */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1.75rem" }}>
        {project.tags.map(tag => (
          <span key={tag} style={{
            fontFamily: "var(--mono)", fontSize: "0.72rem", letterSpacing: 1,
            padding: "3px 10px",
            background: "rgba(0,255,80,0.07)", border: "1px solid rgba(0,255,80,0.2)",
            borderRadius: 3, color: "var(--green)",
          }}>
            {tag}
          </span>
        ))}
      </div>

      {/* Links */}
      <div style={{ display: "flex", gap: "1rem" }}>
        <a href={project.demo} target="_blank" rel="noopener noreferrer" style={{
          fontFamily: "var(--mono)", fontSize: "0.78rem", letterSpacing: 1,
          color: "#000", background: "var(--green)",
          padding: "0.5rem 1.1rem", borderRadius: 3,
          textDecoration: "none", fontWeight: 700, transition: "opacity 0.2s",
        }}
          onMouseOver={e => e.currentTarget.style.opacity = 0.85}
          onMouseOut={e => e.currentTarget.style.opacity = 1}
        >
          Live Demo →
        </a>
        <a href={project.repo} target="_blank" rel="noopener noreferrer" style={{
          fontFamily: "var(--mono)", fontSize: "0.78rem", letterSpacing: 1,
          color: "var(--muted)", border: "1px solid var(--border)",
          padding: "0.5rem 1.1rem", borderRadius: 3,
          textDecoration: "none", transition: "color 0.2s, border-color 0.2s",
        }}
          onMouseOver={e => { e.currentTarget.style.color = "var(--fg)"; e.currentTarget.style.borderColor = "var(--fg)"; }}
          onMouseOut={e => { e.currentTarget.style.color = "var(--muted)"; e.currentTarget.style.borderColor = "var(--border)"; }}
        >
          Source
        </a>
      </div>
    </div>
  );
}