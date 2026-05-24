import React, { useState, useEffect } from "react";
import ticketApi from "../../api/ticketApi";
import { useToast } from "../../context/ToastContext";
import { PriorityBadge, StatusBadge } from "../ui/Badge";
import Spinner from "../ui/Spinner";

export default function EditTicketModal({ show, onClose, onSuccess, ticket }) {
  const { addToast } = useToast();
  const [form, setForm]       = useState({ priority: "MEDIUM", status: "OPEN", description: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");

  const darkMode = localStorage.getItem("theme") !== "light";
  const bg       = darkMode ? "#1e293b" : "#ffffff";
  const border   = darkMode ? "#334155" : "#e2e8f0";
  const text     = darkMode ? "#e2e8f0" : "#1e293b";
  const subText  = darkMode ? "#94a3b8" : "#64748b";
  const inputBg  = darkMode ? "#0f172a" : "#f8fafc";

  useEffect(() => {
    if (ticket) { setForm({ priority: ticket.priority || "MEDIUM", status: ticket.status || "OPEN", description: ticket.description || "" }); setError(""); }
  }, [ticket]);

  const set = (key) => (e) => setForm((p) => ({ ...p, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault(); setError(""); setLoading(true);
    try {
      await ticketApi.update(ticket.id, { id: ticket.id, ...form });
      addToast("Ticket #" + ticket.id + " updated!", "success");
      onSuccess(); onClose();
    } catch (err) { setError(err.response?.data || "Failed to update."); }
    finally { setLoading(false); }
  };

  if (!show || !ticket) return null;

  const inputStyle = { width: "100%", background: inputBg, border: "1px solid " + border, borderRadius: 8, color: text, fontSize: 13, padding: "10px 12px", outline: "none", boxSizing: "border-box" };
  const labelStyle = { display: "block", fontSize: 11, fontWeight: 700, color: subText, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" };

  return (
    <div onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)", zIndex: 500, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div style={{ background: bg, border: "1px solid " + border, borderRadius: 20, width: "100%", maxWidth: 480, padding: 32, boxShadow: "0 25px 50px rgba(0,0,0,0.3)" }}>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
          <h5 style={{ margin: 0, fontWeight: 800, color: text, fontSize: 18 }}>
            <i className="bi bi-pencil-square me-2" style={{ color: "#f59e0b" }}></i>
            Edit Ticket <span style={{ color: "#2563eb" }}>#{ticket.id}</span>
          </h5>
          <button onClick={onClose} style={{ background: "none", border: "none", color: subText, cursor: "pointer", fontSize: 20 }}>✕</button>
        </div>

        {error && <div style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.25)", borderRadius: 8, padding: "10px 14px", color: "#ef4444", fontSize: 13, marginBottom: 16 }}>{error}</div>}

        <div style={{ display: "flex", gap: 8, alignItems: "center", background: darkMode ? "#0f172a" : "#f8fafc", border: "1px solid " + border, borderRadius: 8, padding: "10px 12px", marginBottom: 20 }}>
          <span style={{ fontSize: 11, color: subText }}>Current:</span>
          <PriorityBadge value={ticket.priority} />
          <StatusBadge value={ticket.status} />
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
            <div>
              <label style={labelStyle}>Priority</label>
              <select style={{ ...inputStyle, cursor: "pointer" }} value={form.priority} onChange={set("priority")}
                onFocus={e => e.target.style.borderColor = "#2563eb"} onBlur={e => e.target.style.borderColor = border}>
                {["LOW", "MEDIUM", "HIGH", "CRITICAL"].map(v => <option key={v} value={v} style={{ background: inputBg }}>{v}</option>)}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Status</label>
              <select style={{ ...inputStyle, cursor: "pointer" }} value={form.status} onChange={set("status")}
                onFocus={e => e.target.style.borderColor = "#2563eb"} onBlur={e => e.target.style.borderColor = border}>
                {["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"].map(v => <option key={v} value={v} style={{ background: inputBg }}>{v.replace(/_/g, " ")}</option>)}
              </select>
            </div>
          </div>

          <div style={{ marginBottom: 24 }}>
            <label style={labelStyle}>Description</label>
            <textarea style={{ ...inputStyle, resize: "vertical", minHeight: 100 }} value={form.description} onChange={set("description")} placeholder="Updated description..."
              onFocus={e => e.target.style.borderColor = "#2563eb"} onBlur={e => e.target.style.borderColor = border} />
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            <button type="submit" disabled={loading} style={{ flex: 1, padding: "11px", background: "linear-gradient(135deg, #10b981, #2563eb)", border: "none", borderRadius: 10, color: "#fff", fontWeight: 700, fontSize: 14, cursor: loading ? "not-allowed" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
              {loading ? <><Spinner /><span>Saving...</span></> : <><i className="bi bi-check-lg"></i> Save Changes</>}
            </button>
            <button type="button" onClick={onClose} style={{ flex: 1, padding: "11px", background: "transparent", border: "1px solid " + border, borderRadius: 10, color: text, fontWeight: 600, fontSize: 14, cursor: "pointer" }}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
