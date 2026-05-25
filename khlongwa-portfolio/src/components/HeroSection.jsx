import { PERSONAL } from "../data";
import { useTypewriter } from "../hooks";
import Cursor from "./Cursor";

export default function HeroSection() {
  const line1 = useTypewriter(`$ whoami`, 60, 300);
  const line2 = useTypewriter(PERSONAL.name, 55, 1100);
  const line3 = useTypewriter(`$ cat title.txt`, 55, 2200);
  const line4 = useTypewriter(PERSONAL.title, 45, 3000);
  const line5 = useTypewriter(`$ cat about.txt`, 55, 4200);
  const line6 = useTypewriter(PERSONAL.tagline, 22, 5000);
  const showButtons = line6.displayed.length > 10;

  return (
    <section id="hero" style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      padding: "0 clamp(1.25rem, 5vw, 3rem)",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Scanline overlay */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,80,0.012) 2px, rgba(0,255,80,0.012) 4px)",
        zIndex: 0,
      }} />

      {/* Ambient glow */}
      <div style={{
        position: "absolute", top: "30%", left: "-10%",
        width: "50vw", height: "50vw", pointerEvents: "none", zIndex: 0,
        background: "radial-gradient(circle, rgba(0,255,80,0.04) 0%, transparent 70%)",
      }} />

      <div style={{ maxWidth: 1100, margin: "0 auto", width: "100%", paddingTop: 80, position: "relative", zIndex: 1 }}>
        {/* Terminal chrome */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 6,
          marginBottom: "2rem", padding: "6px 14px",
          background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 4,
        }}>
          {["#ff5f57", "#febc2e", "#28c840"].map(color => (
            <span key={color} style={{ width: 10, height: 10, borderRadius: "50%", background: color, display: "inline-block" }} />
          ))}
          <span style={{ fontFamily: "var(--mono)", fontSize: "0.7rem", color: "var(--muted)", marginLeft: 8 }}>
            portfolio — bash — 80×24
          </span>
        </div>

        {/* Typewriter lines */}
        <div style={{ fontFamily: "var(--mono)", lineHeight: 1.9 }}>
          {line1.displayed && (
            <p style={{ margin: "0 0 0.25rem", color: "var(--muted)", fontSize: "clamp(0.85rem, 2vw, 1rem)" }}>
              {line1.displayed}{!line1.done && <Cursor />}
            </p>
          )}
          {line2.displayed && (
            <h1 style={{ margin: "0 0 1.5rem", fontFamily: "var(--display)", fontWeight: 700, color: "var(--fg)", letterSpacing: -1, lineHeight: 1.1, fontSize: "clamp(2.2rem, 6vw, 4.5rem)" }}>
              {line2.displayed}{!line2.done && <Cursor />}
            </h1>
          )}
          {line3.displayed && (
            <p style={{ margin: "0 0 0.25rem", color: "var(--muted)", fontSize: "clamp(0.85rem, 2vw, 1rem)" }}>
              {line3.displayed}{!line3.done && <Cursor />}
            </p>
          )}
          {line4.displayed && (
            <p style={{ margin: "0 0 1.5rem", color: "var(--amber)", fontSize: "clamp(1rem, 2.5vw, 1.3rem)", letterSpacing: 1 }}>
              {line4.displayed}{!line4.done && <Cursor />}
            </p>
          )}
          {line5.displayed && (
            <p style={{ margin: "0 0 0.25rem", color: "var(--muted)", fontSize: "clamp(0.85rem, 2vw, 1rem)" }}>
              {line5.displayed}{!line5.done && <Cursor />}
            </p>
          )}
          {line6.displayed && (
            <p style={{ margin: "0 0 2.5rem", color: "var(--fg-muted)", maxWidth: 620, lineHeight: 1.6, fontSize: "clamp(0.95rem, 2.2vw, 1.1rem)" }}>
              {line6.displayed}{!line6.done && <Cursor />}
            </p>
          )}
        </div>

        {/* CTA buttons */}
        {showButtons && (
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", animation: "fadeUp 0.6s ease both" }}>
            <a href="#projects" style={{
              display: "inline-block", padding: "0.7rem 1.6rem",
              background: "var(--green)", color: "#000", fontFamily: "var(--mono)",
              fontSize: "0.82rem", letterSpacing: 2, textTransform: "uppercase",
              textDecoration: "none", fontWeight: 700, borderRadius: 3, transition: "opacity 0.2s",
            }}
              onMouseOver={e => e.currentTarget.style.opacity = 0.85}
              onMouseOut={e => e.currentTarget.style.opacity = 1}
            >
              View Projects
            </a>
            <a href={`https://github.com/${PERSONAL.github}`} target="_blank" rel="noopener noreferrer" style={{
              display: "inline-block", padding: "0.7rem 1.6rem",
              border: "1px solid var(--border)", color: "var(--fg-muted)", fontFamily: "var(--mono)",
              fontSize: "0.82rem", letterSpacing: 2, textTransform: "uppercase",
              textDecoration: "none", borderRadius: 3, transition: "border-color 0.2s, color 0.2s",
            }}
              onMouseOver={e => { e.currentTarget.style.borderColor = "var(--green)"; e.currentTarget.style.color = "var(--green)"; }}
              onMouseOut={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--fg-muted)"; }}
            >
              GitHub
            </a>
          </div>
        )}

        {/* Scroll hint */}
        <div style={{ marginTop: "5rem", display: "flex", alignItems: "center", gap: 12, opacity: 0.4 }}>
          <div style={{ width: 1, height: 40, background: "var(--green)", animation: "pulse 2s ease-in-out infinite" }} />
          <span style={{ fontFamily: "var(--mono)", fontSize: "0.7rem", letterSpacing: 3, color: "var(--muted)", textTransform: "uppercase" }}>scroll</span>
        </div>
      </div>
    </section>
  );
}
