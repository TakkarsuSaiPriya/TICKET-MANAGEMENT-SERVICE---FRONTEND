import React from "react";
import StatsRow from "../components/tickets/StatsRow";
import TicketTable from "../components/tickets/TicketTable";
import { useAuth } from "../context/AuthContext";

export default function DashboardPage({ tickets, loading, onView, onEdit, onDelete, onRefresh, T }) {
  const { user } = useAuth() || {};
  const today = new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });

  const text    = T ? T.text    : "#1e293b";
  const subText = T ? T.subText : "#64748b";
  const border  = T ? T.border  : "#e2e8f0";
  const dark    = T ? T.dark    : false;

  return (
    <div style={{ padding: "28px 32px" }}>

      {/* Welcome Banner */}
      <div style={{
        background: dark ? "linear-gradient(135deg, #1e3a5f, #1e293b)" : "linear-gradient(135deg, #dbeafe, #ede9fe)",
        border: "1px solid " + (dark ? "rgba(37,99,235,0.2)" : "rgba(37,99,235,0.15)"),
        borderRadius: 14, padding: "22px 28px", marginBottom: 24,
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{
            width: 48, height: 48,
            background: "linear-gradient(135deg, #2563eb, #7c3aed)",
            borderRadius: 12,
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "#fff", fontWeight: 800, fontSize: 20, flexShrink: 0,
          }}>
            {(user || "A")[0].toUpperCase()}
          </div>
          <div>
            <h5 style={{ color: text, fontWeight: 800, margin: 0, fontSize: 18 }}>
              Welcome back, <span style={{ color: "#2563eb" }}>{user}</span>
            </h5>
            <p style={{ color: subText, margin: "3px 0 0", fontSize: 13 }}>
              Here is your support ticket overview for today
            </p>
          </div>
        </div>
        <div style={{
          background: "rgba(37,99,235,0.12)", border: "1px solid rgba(37,99,235,0.25)",
          borderRadius: 10, padding: "8px 16px", color: "#2563eb",
          fontSize: 12, fontWeight: 600, display: "flex", alignItems: "center", gap: 8, whiteSpace: "nowrap",
        }}>
          <i className="bi bi-calendar3"></i>{today}
        </div>
      </div>

      {/* Stats */}
      <StatsRow tickets={tickets} T={T} />

      {/* Recent Tickets Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
        <div>
          <h6 style={{ color: text, fontWeight: 700, margin: 0, fontSize: 15 }}>
            <i className="bi bi-clock-history me-2" style={{ color: "#3b82f6" }}></i>
            Recent Tickets
          </h6>
          <p style={{ color: subText, margin: "3px 0 0", fontSize: 12 }}>
            Showing {Math.min(tickets.length, 8)} of {tickets.length} tickets
          </p>
        </div>
        <button onClick={onRefresh}
          style={{ background: "transparent", border: "1px solid " + border, borderRadius: 8, color: subText, fontSize: 12, padding: "7px 14px", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, transition: "all 0.2s" }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "#3b82f6"; e.currentTarget.style.color = "#3b82f6"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = border; e.currentTarget.style.color = subText; }}>
          <i className="bi bi-arrow-clockwise"></i> Refresh
        </button>
      </div>

      <TicketTable tickets={tickets.slice(0, 8)} loading={loading} onView={onView} onEdit={onEdit} onDelete={onDelete} T={T} />
    </div>
  );
}
