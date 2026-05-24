import React from "react";
import TicketTable from "../components/tickets/TicketTable";

export default function TicketsPage({ tickets, loading, onView, onEdit, onDelete, onRefresh, onNew, T }) {
  return (
    <div style={{ padding: "28px 32px" }}>

      {/* Section info + actions */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <p style={{ color: T ? T.subText : "#64748b", margin: 0, fontSize: 13 }}>
          {tickets.length} ticket{tickets.length !== 1 ? "s" : ""} total
        </p>
        <button
          onClick={onRefresh}
          style={{
            background: "transparent",
            border: "1px solid " + (T ? T.border : "#e2e8f0"),
            borderRadius: 8,
            color: T ? T.subText : "#64748b",
            fontSize: 12,
            padding: "7px 14px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 6,
            transition: "all 0.2s",
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "#3b82f6"; e.currentTarget.style.color = "#3b82f6"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = T ? T.border : "#e2e8f0"; e.currentTarget.style.color = T ? T.subText : "#64748b"; }}
        >
          <i className="bi bi-arrow-clockwise"></i> Refresh
        </button>
      </div>

      <TicketTable
        tickets={tickets}
        loading={loading}
        onView={onView}
        onEdit={onEdit}
        onDelete={onDelete}
        T={T}
      />
    </div>
  );
}
