import { PROJECTS } from "../data";
import { useInView } from "../hooks";
import SectionLabel from "./SectionLabel";
import ProjectCard from "./ProjectCard";

export default function ProjectsSection() {
  const [ref, inView] = useInView();

  return (
    <section id="projects" ref={ref} style={{
      padding: "clamp(4rem, 10vw, 8rem) clamp(1.25rem, 5vw, 3rem)",
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(30px)",
      transition: "opacity 0.7s ease, transform 0.7s ease",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel>03 / Projects</SectionLabel>
        <p style={{ color: "var(--fg-muted)", fontFamily: "var(--mono)", fontSize: "0.85rem", marginBottom: "2.5rem", letterSpacing: 1 }}>
          
        </p>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 320px), 1fr))",
          gap: "1.5rem",
        }}>
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
