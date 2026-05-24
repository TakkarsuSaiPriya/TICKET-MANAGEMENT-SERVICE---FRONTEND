import React from "react";

const STATS = [
  { label: "Total Tickets", icon: "bi-ticket-perforated-fill", color: "#3b82f6", bg: "rgba(59,130,246,0.12)",  filter: () => true },
  { label: "Open",          icon: "bi-folder2-open",           color: "#06b6d4", bg: "rgba(6,182,212,0.12)",   filter: (t) => t.status === "OPEN" },
  { label: "In Progress",   icon: "bi-arrow-repeat",           color: "#f59e0b", bg: "rgba(245,158,11,0.12)",  filter: (t) => t.status === "IN_PROGRESS" },
  { label: "Resolved",      icon: "bi-check-circle-fill",      color: "#10b981", bg: "rgba(16,185,129,0.12)",  filter: (t) => t.status === "RESOLVED" || t.status === "CLOSED" },
];

export default function StatsRow({ tickets, T }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 28 }}>
      {STATS.map((s) => (
        <StatCard key={s.label} stat={s} count={tickets.filter(s.filter).length} T={T} />
      ))}
    </div>
  );
}

function StatCard({ stat: s, count, T }) {
  const [hovered, setHovered] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: T.cardBg,
        border: "1px solid " + (hovered ? s.color + "44" : T.border),
        borderRadius: 14, padding: "20px 22px",
        display: "flex", alignItems: "center", gap: 16,
        cursor: "default", transition: "all 0.2s",
        transform: hovered ? "translateY(-2px)" : "none",
        boxShadow: hovered ? "0 8px 24px " + s.color + "22" : T.shadow,
        position: "relative", overflow: "hidden",
      }}
    >
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: "linear-gradient(90deg," + s.color + ", transparent)", borderRadius: "14px 14px 0 0" }} />
      <div style={{ width: 50, height: 50, borderRadius: 12, background: s.bg, border: "1px solid " + s.color + "33", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <i className={"bi " + s.icon} style={{ fontSize: 22, color: s.color }}></i>
      </div>
      <div>
        <div style={{ fontSize: 30, fontWeight: 800, color: s.color, lineHeight: 1 }}>{count}</div>
        <div style={{ fontSize: 12, color: T.subText, marginTop: 5, fontWeight: 500 }}>{s.label}</div>
      </div>
    </div>
  );
}
