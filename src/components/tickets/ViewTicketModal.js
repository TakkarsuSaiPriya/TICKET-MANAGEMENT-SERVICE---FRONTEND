import React, { useState, useEffect } from "react";
import ticketApi from "../../api/ticketApi";
import { PriorityBadge, StatusBadge } from "../ui/Badge";
import Spinner from "../ui/Spinner";

export default function ViewTicketModal({ show, onClose, ticketId, onEdit, onDelete }) {
  const [ticket, setTicket]   = useState(null);
  const [loading, setLoading] = useState(false);

  const darkMode = localStorage.getItem("theme") !== "light";
  const bg       = darkMode ? "#1e293b" : "#ffffff";
  const border   = darkMode ? "#334155" : "#e2e8f0";
  const text     = darkMode ? "#e2e8f0" : "#1e293b";
  const subText  = darkMode ? "#94a3b8" : "#64748b";
  const sectionBg = darkMode ? "#0f172a" : "#f8fafc";

  useEffect(() => {
    if (show && ticketId != null) {
      setLoading(true);
      ticketApi.getById(ticketId).then(res => setTicket(res.data)).catch(() => setTicket(null)).finally(() => setLoading(false));
    } else { setTicket(null); }
  }, [show, ticketId]);

  if (!show) return null;

  return (
    <div onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)", zIndex: 500, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div style={{ background: bg, border: "1px solid " + border, borderRadius: 20, width: "100%", maxWidth: 480, padding: 32, boxShadow: "0 25px 50px rgba(0,0,0,0.3)" }}>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
          <h5 style={{ margin: 0, fontWeight: 800, color: text, fontSize: 18 }}>
            <i className="bi bi-file-earmark-text me-2" style={{ color: "#06b6d4" }}></i>Ticket Details
          </h5>
          <button onClick={onClose} style={{ background: "none", border: "none", color: subText, cursor: "pointer", fontSize: 20 }}>✕</button>
        </div>

        {loading ? (
          <div style={{ textAlign: "center", padding: "40px 0" }}>
            <Spinner color="primary" size="" />
            <p style={{ color: subText, marginTop: 12, fontSize: 13 }}>Loading...</p>
          </div>
        ) : !ticket ? (
          <p style={{ color: subText, textAlign: "center", padding: "40px 0" }}>Ticket not found.</p>
        ) : (
          <>
            <div style={{ display: "flex", alignItems: "center", gap: 16, background: sectionBg, border: "1px solid " + border, borderRadius: 12, padding: "16px 20px", marginBottom: 16 }}>
              <span style={{ color: "#3b82f6", fontWeight: 800, fontSize: 28 }}>#{ticket.id}</span>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <PriorityBadge value={ticket.priority} />
                <StatusBadge value={ticket.status} />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
              <div style={{ background: sectionBg, border: "1px solid " + border, borderRadius: 10, padding: "12px 14px" }}>
                <div style={{ fontSize: 10, color: subText, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>Priority</div>
                <PriorityBadge value={ticket.priority} />
              </div>
              <div style={{ background: sectionBg, border: "1px solid " + border, borderRadius: 10, padding: "12px 14px" }}>
                <div style={{ fontSize: 10, color: subText, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>Status</div>
                <StatusBadge value={ticket.status} />
              </div>
            </div>

            <div style={{ background: sectionBg, border: "1px solid " + border, borderRadius: 10, padding: "14px 16px", marginBottom: 24 }}>
              <div style={{ fontSize: 10, color: subText, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>Description</div>
              <p style={{ color: text, margin: 0, lineHeight: 1.75, fontSize: 14 }}>
                {ticket.description || <span style={{ color: subText }}>No description provided.</span>}
              </p>
            </div>

            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => { onEdit(ticket); onClose(); }}
                style={{ flex: 1, padding: "10px", background: "linear-gradient(135deg, #f59e0b, #ef4444)", border: "none", borderRadius: 10, color: "#fff", fontWeight: 700, fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                <i className="bi bi-pencil"></i> Edit
              </button>
              <button onClick={() => { onDelete(ticket.id); onClose(); }}
                style={{ flex: 1, padding: "10px", background: "linear-gradient(135deg, #ef4444, #b91c1c)", border: "none", borderRadius: 10, color: "#fff", fontWeight: 700, fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                <i className="bi bi-trash"></i> Delete
              </button>
              <button onClick={onClose}
                style={{ flex: 1, padding: "10px", background: "transparent", border: "1px solid " + border, borderRadius: 10, color: text, fontWeight: 600, fontSize: 13, cursor: "pointer" }}>
                Close
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
