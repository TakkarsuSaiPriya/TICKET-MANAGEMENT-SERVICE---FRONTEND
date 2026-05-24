import React from "react";
import { PriorityBadge, StatusBadge } from "../ui/Badge";
import EmptyState from "../ui/EmptyState";
import Spinner from "../ui/Spinner";
import { useAuth } from "../../context/AuthContext";

export default function TicketTable({ tickets, loading, onView, onEdit, onDelete, T }) {
  const { isAdmin } = useAuth() || {};

  if (loading) {
    return (
      <div style={{ background: T.cardBg, border: "1px solid " + T.border, borderRadius: 12, padding: "48px 24px", textAlign: "center" }}>
        <Spinner color="primary" size="" />
        <p style={{ color: T.subText, marginTop: 12, marginBottom: 0, fontSize: 13 }}>Loading tickets...</p>
      </div>
    );
  }

  if (!tickets || tickets.length === 0) {
    return (
      <div style={{ background: T.cardBg, border: "1px solid " + T.border, borderRadius: 12 }}>
        <EmptyState />
      </div>
    );
  }

  return (
    <div style={{ background: T.cardBg, border: "1px solid " + T.border, borderRadius: 12, overflow: "hidden", boxShadow: T.shadow }}>
      <div className="table-responsive">
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: T.theadBg, borderBottom: "1px solid " + T.border }}>
              {["ID", "Description", "Priority", "Status", "Actions"].map(h => (
                <th key={h} style={{ padding: "12px 20px", fontSize: 11, letterSpacing: "0.07em", textTransform: "uppercase", color: T.muted, fontWeight: 600, textAlign: "left", border: "none" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tickets.map(ticket => (
              <TicketRow key={ticket.id} ticket={ticket} isAdmin={isAdmin} onView={onView} onEdit={onEdit} onDelete={onDelete} T={T} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function TicketRow({ ticket, isAdmin, onView, onEdit, onDelete, T }) {
  const [hovered, setHovered] = React.useState(false);
  return (
    <tr onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{ borderBottom: "1px solid " + T.border, background: hovered ? T.hoverRow : "transparent", transition: "background 0.15s" }}>
      <td style={{ padding: "14px 20px", border: "none" }}>
        <span style={{ color: "#3b82f6", fontWeight: 700, fontSize: 13 }}>#{ticket.id}</span>
      </td>
      <td style={{ padding: "14px 20px", maxWidth: 300, border: "none" }}>
        <span style={{ display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: T.text, fontSize: 13 }} title={ticket.description}>
          {ticket.description || <span style={{ color: T.muted }}>No description</span>}
        </span>
      </td>
      <td style={{ padding: "14px 20px", border: "none" }}><PriorityBadge value={ticket.priority} /></td>
      <td style={{ padding: "14px 20px", border: "none" }}><StatusBadge value={ticket.status} /></td>
      <td style={{ padding: "14px 20px", border: "none" }}>
        <div style={{ display: "flex", gap: 6 }}>
          <button className="btn btn-sm btn-outline-info py-1 px-2" onClick={() => onView(ticket.id)} title="View"><i className="bi bi-eye"></i></button>
          <button className="btn btn-sm btn-outline-warning py-1 px-2" onClick={() => onEdit(ticket)} title="Edit"><i className="bi bi-pencil"></i></button>
          {isAdmin && <button className="btn btn-sm btn-outline-danger py-1 px-2" onClick={() => onDelete(ticket.id)} title="Delete"><i className="bi bi-trash"></i></button>}
        </div>
      </td>
    </tr>
  );
}
