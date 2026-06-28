/**
 * Button — reusable button with variant + size support.
 *
 * variant: "primary" | "ghost" | "danger" | "subtle"
 * size:    "sm" | "md"
 */
const VARIANT_STYLES = {
  primary: {
    background: "#7C6EFF",
    color: "#fff",
    border: "none",
    boxShadow: "none",
  },
  ghost: {
    background: "none",
    color: "#6A6A6A",
    border: "none",
  },
  danger: {
    background: "none",
    color: "#3A3A3A",
    border: "none",
  },
  subtle: {
    background: "rgba(124,110,255,0.15)",
    color: "#A89FFF",
    border: "1px solid rgba(124,110,255,0.35)",
  },
};

const SIZE_STYLES = {
  sm: { padding: "4px 8px",  borderRadius: 6,  fontSize: 12 },
  md: { padding: "0 20px",   borderRadius: 10, fontSize: 14, height: 40 },
};

const HOVER_MAP = {
  primary: { background: "#6A5CE8", boxShadow: "0 4px 20px rgba(124,110,255,0.35)" },
  ghost:   { color: "#7C6EFF", background: "rgba(124,110,255,0.1)" },
  danger:  { color: "#FF5A5A", background: "rgba(255,80,80,0.1)" },
  subtle:  { background: "rgba(124,110,255,0.28)", color: "#fff" },
};

import { useState } from "react";

const Button = ({
  children,
  variant = "primary",
  size = "md",
  onClick,
  disabled = false,
  type = "button",
  ariaLabel,
  style = {},
}) => {
  const [hovered, setHovered] = useState(false);

  const base = {
    fontFamily: "inherit",
    fontWeight: 500,
    cursor: disabled ? "not-allowed" : "pointer",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    transition: "all 0.15s",
    opacity: disabled ? 0.3 : 1,
    flexShrink: 0,
    ...VARIANT_STYLES[variant],
    ...SIZE_STYLES[size],
    ...(hovered && !disabled ? HOVER_MAP[variant] : {}),
    ...style,
  };

  return (
    <button
      type={type}
      style={base}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {children}
    </button>
  );
};

export default Button;