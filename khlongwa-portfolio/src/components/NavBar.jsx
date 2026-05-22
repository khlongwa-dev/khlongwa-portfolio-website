import { useState } from "react";
import { NAV_LINKS, PERSONAL } from "../data";
import { useScrolled } from "../hooks";

export default function NavBar({ active, onNav }) {
  const scrolled = useScrolled(40);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "rgba(10,12,10,0.96)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid var(--border)" : "none",
      transition: "all 0.3s ease",
      padding: "0 clamp(1.25rem, 5vw, 3rem)",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 60 }}>
        <span style={{ fontFamily: "var(--mono)", color: "var(--green)", fontSize: "0.85rem", letterSpacing: 2 }}>
          ~/{PERSONAL.handle}
        </span>

        <ul className="desktop-nav" style={{ display: "flex", gap: "2rem", listStyle: "none", margin: 0, padding: 0 }}>
          {NAV_LINKS.map(link => (
            <li key={link}>
              <a
                href={`#${link}`}
                onClick={(e) => { e.preventDefault(); onNav(link); }}
                style={{
                  fontFamily: "var(--mono)", fontSize: "0.78rem", letterSpacing: 2,
                  textTransform: "uppercase", textDecoration: "none", transition: "color 0.2s",
                  color: active === link ? "var(--green)" : "var(--muted)",
                  borderBottom: active === link ? "1px solid var(--green)" : "none",
                  paddingBottom: 2,
                }}
              >
                {active === link ? "> " : ""}{link}
              </a>
            </li>
          ))}
        </ul>

        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: "none", border: "none", cursor: "pointer", padding: 8, display: "none" }}
          aria-label="Menu"
        >
          {[
            menuOpen ? "rotate(45deg) translate(5px,5px)" : "none",
            null,
            menuOpen ? "rotate(-45deg) translate(5px,-5px)" : "none",
          ].map((transform, i) => (
            <div key={i} style={{
              width: 22, height: 2, background: "var(--green)",
              marginBottom: i < 2 ? 5 : 0, transition: "all 0.3s",
              transform: transform ?? "none",
              opacity: i === 1 && menuOpen ? 0 : 1,
            }} />
          ))}
        </button>
      </div>

      {menuOpen && (
        <div style={{ background: "rgba(10,12,10,0.98)", borderTop: "1px solid var(--border)", padding: "1rem 2rem 1.5rem" }}>
          {NAV_LINKS.map(link => (
            <a
              key={link}
              href={`#${link}`}
              onClick={(e) => { e.preventDefault(); onNav(link); setMenuOpen(false); }}
              style={{
                display: "block", padding: "0.75rem 0",
                fontFamily: "var(--mono)", fontSize: "0.9rem", letterSpacing: 2,
                textTransform: "uppercase", textDecoration: "none",
                color: active === link ? "var(--green)" : "var(--muted)",
                borderBottom: "1px solid var(--border)",
              }}
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
