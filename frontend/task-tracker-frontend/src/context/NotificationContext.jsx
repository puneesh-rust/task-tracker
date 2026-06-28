import { createContext, useCallback, useContext, useState } from "react";

const NotificationContext = createContext(null);

let _id = 0;

/**
 * Provides toast notifications to the whole app.
 * Usage:  const { notify } = useNotification();
 *         notify("Task added!", "success");
 *         notify("Something went wrong.", "error");
 */
export const NotificationProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const notify = useCallback((message, type = "success") => {
    const id = ++_id;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }, []);

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <NotificationContext.Provider value={{ notify }}>
      {children}
      <ToastContainer toasts={toasts} dismiss={dismiss} />
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error("useNotification must be used within NotificationProvider");
  return ctx;
};

/* ── Toast UI ─────────────────────────────────────────────────────────── */

const ICONS = {
  success: (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M2 7.5L5.5 11L12 3" stroke="currentColor" strokeWidth="1.8"
            strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  error: (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" strokeWidth="1.8"
            strokeLinecap="round" />
    </svg>
  ),
  info: (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M7 6v4M7 4.5v.5" stroke="currentColor" strokeWidth="1.6"
            strokeLinecap="round" />
    </svg>
  ),
};

const ToastContainer = ({ toasts, dismiss }) => (
  <div style={{
    position: "fixed", bottom: 24, right: 24,
    display: "flex", flexDirection: "column", gap: 8,
    zIndex: 9999, pointerEvents: "none",
  }}>
    {toasts.map((t) => (
      <div
        key={t.id}
        onClick={() => dismiss(t.id)}
        style={{
          pointerEvents: "all",
          display: "flex", alignItems: "center", gap: 10,
          padding: "11px 16px",
          borderRadius: 12,
          fontSize: 13, fontFamily: "inherit", fontWeight: 500,
          cursor: "pointer",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          animation: "toastIn 0.25s ease",
          ...(t.type === "success" ? {
            background: "rgba(52,199,89,0.12)",
            border: "1px solid rgba(52,199,89,0.25)",
            color: "#6EE89A",
          } : t.type === "error" ? {
            background: "rgba(255,80,80,0.1)",
            border: "1px solid rgba(255,80,80,0.22)",
            color: "#FF8A8A",
          } : {
            background: "rgba(124,110,255,0.12)",
            border: "1px solid rgba(124,110,255,0.25)",
            color: "#A89FFF",
          }),
        }}
      >
        <span style={{ flexShrink: 0 }}>{ICONS[t.type] ?? ICONS.info}</span>
        {t.message}
      </div>
    ))}
    <style>{`@keyframes toastIn { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }`}</style>
  </div>
);