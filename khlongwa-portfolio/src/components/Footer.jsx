import { PERSONAL } from "../data";

export default function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid var(--border)",
      padding: "1.5rem clamp(1.25rem, 5vw, 3rem)",
      display: "flex", justifyContent: "space-between", alignItems: "center",
      flexWrap: "wrap", gap: "0.75rem",
    }}>
      <span style={{ fontFamily: "var(--mono)", fontSize: "0.72rem", color: "var(--muted)", letterSpacing: 1 }}>
        ~/{PERSONAL.handle} · built with React + Vite
      </span>
      <span style={{ fontFamily: "var(--mono)", fontSize: "0.72rem", color: "var(--muted)", letterSpacing: 1 }}>
        © {new Date().getFullYear()}
      </span>
    </footer>
  );
}
