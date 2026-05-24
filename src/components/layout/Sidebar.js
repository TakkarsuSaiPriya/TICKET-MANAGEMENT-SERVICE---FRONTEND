import React from "react";
import { useAuth } from "../../context/AuthContext";

export default function Sidebar({ activePage, onNavigate, T }) {
  const { user, role, logout } = useAuth() || {};
  const isAdmin = role === "ADMIN";

  return (
    <div style={{
      width: 240, minHeight: "100vh", position: "fixed",
      top: 0, left: 0, bottom: 0, zIndex: 100,
      background: T.sideBg,
      borderRight: "1px solid " + T.border,
      display: "flex", flexDirection: "column",
      transition: "background 0.3s, border-color 0.3s",
      boxShadow: T.dark ? "none" : "2px 0 8px rgba(0,0,0,0.06)",
    }}>

      {/* Logo */}
      <div style={{ padding: "20px 18px", borderBottom: "1px solid " + T.border, display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 36, height: 36, background: "linear-gradient(135deg, #2563eb, #7c3aed)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <i className="bi bi-headset" style={{ color: "#fff", fontSize: 18 }}></i>
        </div>
        <span style={{ fontWeight: 800, fontSize: 18, color: T.text }}>
          Ticket<span style={{ color: "#2563eb" }}>Flow</span>
        </span>
      </div>

      {/* Role Badge */}
      <div style={{ padding: "10px 14px", borderBottom: "1px solid " + T.border }}>
        <div style={{
          background: isAdmin ? "rgba(239,68,68,0.1)" : "rgba(16,185,129,0.1)",
          border: "1px solid " + (isAdmin ? "rgba(239,68,68,0.25)" : "rgba(16,185,129,0.25)"),
          borderRadius: 8, padding: "6px 12px", fontSize: 12, fontWeight: 600,
          color: isAdmin ? "#ef4444" : "#10b981",
          display: "flex", alignItems: "center", gap: 6, justifyContent: "center",
        }}>
          <i className={"bi " + (isAdmin ? "bi-shield-check" : "bi-headset")}></i>
          {isAdmin ? "Administrator" : "Support Agent"}
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "12px 10px" }}>
        <p style={{ fontSize: 10, letterSpacing: "0.08em", textTransform: "uppercase", color: T.muted, padding: "0 8px", marginBottom: 6 }}>Overview</p>
        {isAdmin && <NavBtn active={activePage === "dashboard"} icon="bi-speedometer2" label="Dashboard" onClick={() => onNavigate("dashboard")} T={T} />}
        <NavBtn active={activePage === "tickets"} icon="bi-ticket-perforated" label="All Tickets" onClick={() => onNavigate("tickets")} T={T} />
        <p style={{ fontSize: 10, letterSpacing: "0.08em", textTransform: "uppercase", color: T.muted, padding: "0 8px", marginBottom: 6, marginTop: 16 }}>Actions</p>
        <button onClick={() => onNavigate("create")}
          style={{ width: "100%", textAlign: "left", display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", border: "none", borderRadius: 8, background: "transparent", color: "#10b981", fontSize: 13, fontWeight: 600, cursor: "pointer" }}
          onMouseEnter={e => e.currentTarget.style.background = T.hoverNav}
          onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
          <i className="bi bi-plus-circle"></i> New Ticket
        </button>
      </nav>

      {/* Footer */}
      <div style={{ padding: 14, borderTop: "1px solid " + T.border }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, background: T.hoverNav, borderRadius: 10, padding: "8px 10px", marginBottom: 8 }}>
          <div style={{ width: 32, height: 32, background: "linear-gradient(135deg, #2563eb, #7c3aed)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 14, flexShrink: 0 }}>
            {(user || "U")[0].toUpperCase()}
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: T.text }}>{user}</div>
            <div style={{ fontSize: 11, color: T.muted }}>{isAdmin ? "Administrator" : "Support Agent"}</div>
          </div>
        </div>
        <button onClick={logout}
          style={{ width: "100%", padding: "8px", background: "transparent", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 8, color: "#ef4444", fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}
          onMouseEnter={e => e.currentTarget.style.background = "rgba(239,68,68,0.08)"}
          onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
          <i className="bi bi-box-arrow-right"></i> Sign Out
        </button>
      </div>
    </div>
  );
}

function NavBtn({ active, icon, label, onClick, T }) {
  const [hovered, setHovered] = React.useState(false);
  return (
    <button onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: "100%", textAlign: "left", display: "flex", alignItems: "center", gap: 10,
        padding: "9px 12px", marginBottom: 2, border: "none", borderRadius: 8,
        background: active ? (T.dark ? "rgba(37,99,235,0.18)" : "rgba(37,99,235,0.08)") : hovered ? T.hoverNav : "transparent",
        color: active ? "#2563eb" : T.text,
        fontSize: 13, fontWeight: active ? 700 : 400, cursor: "pointer", transition: "all 0.15s",
      }}>
      <i className={"bi " + icon}></i>{label}
    </button>
  );
}
