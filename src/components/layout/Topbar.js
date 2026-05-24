import React from "react";

export default function Topbar({ title, subtitle, onNewTicket, T, onThemeToggle }) {
  return (
    <div style={{
      background: T.topBg,
      borderBottom: "1px solid " + T.border,
      padding: "16px 28px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      position: "sticky", top: 0, zIndex: 99,
      boxShadow: T.dark ? "none" : "0 2px 8px rgba(0,0,0,0.06)",
      transition: "background 0.3s, border-color 0.3s",
    }}>
      <h4 style={{ margin: 0, fontWeight: 800, fontSize: 22, color: T.text, letterSpacing: "-0.3px" }}>
        {title} <span style={{ color: "#2563eb" }}>{subtitle}</span>
      </h4>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <button onClick={onThemeToggle} style={{
          background: T.hoverNav, border: "1px solid " + T.border,
          borderRadius: 8, color: T.text, fontSize: 12, fontWeight: 600,
          padding: "7px 14px", cursor: "pointer",
          display: "flex", alignItems: "center", gap: 6, transition: "all 0.2s",
        }}>
          {T.dark
            ? <><i className="bi bi-sun-fill" style={{ color: "#f59e0b" }}></i> Light Mode</>
            : <><i className="bi bi-moon-fill" style={{ color: "#6366f1" }}></i> Dark Mode</>
          }
        </button>
        <button onClick={onNewTicket} style={{
          background: "linear-gradient(135deg, #2563eb, #7c3aed)", border: "none",
          borderRadius: 8, color: "#fff", fontSize: 13, fontWeight: 700,
          padding: "8px 18px", cursor: "pointer",
          display: "flex", alignItems: "center", gap: 6,
          boxShadow: "0 4px 12px rgba(37,99,235,0.35)",
        }}>
          <i className="bi bi-plus-lg"></i> New Ticket
        </button>
      </div>
    </div>
  );
}
