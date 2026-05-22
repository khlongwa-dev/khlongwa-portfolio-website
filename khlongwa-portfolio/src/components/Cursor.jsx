export default function Cursor() {
  return (
    <span style={{
      display: "inline-block",
      width: "2px",
      height: "1.1em",
      background: "var(--green)",
      marginLeft: "2px",
      verticalAlign: "middle",
      animation: "blink 1s step-end infinite",
    }} />
  );
}
