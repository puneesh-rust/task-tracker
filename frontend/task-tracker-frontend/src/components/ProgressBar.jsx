/**
 * ProgressBar — reusable animated progress indicator.
 * Props: pct (0-100)
 */
const ProgressBar = ({ pct }) => (
  <div style={{
    marginTop: 22,
    display: "flex",
    alignItems: "center",
    gap: 10,
    maxWidth: 320,
    margin: "22px auto 0",
  }}>
    <div style={{
      flex: 1,
      height: 3,
      background: "rgba(255,255,255,0.07)",
      borderRadius: 99,
      overflow: "hidden",
    }}>
      <div style={{
        height: "100%",
        width: `${pct}%`,
        background: "linear-gradient(90deg, #7C6EFF, #B8AEFF)",
        borderRadius: 99,
        transition: "width 0.5s cubic-bezier(.4,0,.2,1)",
        boxShadow: "0 0 8px rgba(124,110,255,0.6)",
      }} />
    </div>
    <span style={{ fontSize: 11, color: "#6A6A6A", whiteSpace: "nowrap", minWidth: 30, textAlign: "right" }}>
      {pct}%
    </span>
  </div>
);

export default ProgressBar;