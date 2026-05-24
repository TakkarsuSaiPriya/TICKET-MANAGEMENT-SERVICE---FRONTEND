import React, { useState, useEffect } from "react";
import ticketApi from "../../api/ticketApi";
import { useToast } from "../../context/ToastContext";
import Spinner from "../ui/Spinner";

function nowLocal() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
}

function buildXml({ customerId, issueType, priority, description, submittedAt }) {
  const iso = submittedAt ? new Date(submittedAt).toISOString().replace(".000Z", "") : "";
  return `<Ticket>\n  <customerId>${customerId || "0"}</customerId>\n  <issueType>${issueType}</issueType>\n  <priority>${priority}</priority>\n  <description>${description}</description>\n  <submittedAt>${iso}</submittedAt>\n</Ticket>`;
}

const INIT = { customerId: "", issueType: "TECHNICAL", priority: "MEDIUM", description: "", submittedAt: "" };

export default function CreateTicketModal({ show, onClose, onSuccess }) {
  const { addToast } = useToast();
  const [form, setForm]       = useState({ ...INIT, submittedAt: nowLocal() });
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");

  const darkMode  = localStorage.getItem("theme") !== "light";
  const bg        = darkMode ? "#1e293b" : "#ffffff";
  const border    = darkMode ? "#334155" : "#e2e8f0";
  const text      = darkMode ? "#e2e8f0" : "#1e293b";
  const subText   = darkMode ? "#94a3b8" : "#64748b";
  const inputBg   = darkMode ? "#0f172a" : "#f8fafc";
  const headerBg  = darkMode ? "#0f172a" : "#f8fafc";

  useEffect(() => {
    if (show) { setForm({ ...INIT, submittedAt: nowLocal() }); setError(""); }
  }, [show]);

  const set = (key) => (e) => setForm((p) => ({ ...p, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.customerId || !form.description || !form.submittedAt) {
      setError("Customer ID, description and date are required."); return;
    }
    setError(""); setLoading(true);
    try {
      await ticketApi.create(buildXml(form));
      addToast("Ticket created successfully!", "success");
      onSuccess(); onClose();
    } catch (err) { setError(err.response?.data || "Failed to create ticket."); }
    finally { setLoading(false); }
  };

  if (!show) return null;

  const inputStyle = {
    width: "100%",
    background: inputBg,
    border: "1px solid " + border,
    borderRadius: 8,
    color: text,
    fontSize: 13,
    padding: "10px 12px",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s",
  };

  const labelStyle = {
    display: "block",
    fontSize: 11,
    fontWeight: 700,
    color: subText,
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: "0.06em",
  };

  return (
    <div
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      style={{
        position: "fixed", inset: 0,
        background: "rgba(0,0,0,0.65)",
        backdropFilter: "blur(6px)",
        zIndex: 500,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
      }}
    >
      <div style={{
        background: bg,
        border: "1px solid " + border,
        borderRadius: 20,
        width: "100%",
        maxWidth: 560,
        maxHeight: "92vh",
        overflowY: "auto",
        boxShadow: "0 25px 60px rgba(0,0,0,0.35)",
      }}>

        {/* Modal Header */}
        <div style={{
          background: headerBg,
          borderBottom: "1px solid " + border,
          borderRadius: "20px 20px 0 0",
          padding: "20px 28px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{
              width: 38, height: 38,
              background: "linear-gradient(135deg, #2563eb, #7c3aed)",
              borderRadius: 10,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <i className="bi bi-ticket-perforated" style={{ color: "#fff", fontSize: 18 }}></i>
            </div>
            <div>
              <h5 style={{ margin: 0, fontWeight: 800, color: text, fontSize: 16 }}>Create New Ticket</h5>
              <p style={{ margin: 0, fontSize: 11, color: subText }}>Fill in the details below</p>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: darkMode ? "#334155" : "#e2e8f0",
              border: "none",
              borderRadius: 8,
              color: text,
              cursor: "pointer",
              fontSize: 16,
              width: 32, height: 32,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >✕</button>
        </div>

        {/* Modal Body */}
        <div style={{ padding: "24px 28px" }}>

          {error && (
            <div style={{
              background: "rgba(239,68,68,0.08)",
              border: "1px solid rgba(239,68,68,0.25)",
              borderRadius: 8, padding: "10px 14px",
              color: "#ef4444", fontSize: 13, marginBottom: 18,
              display: "flex", alignItems: "center", gap: 8,
            }}>
              <i className="bi bi-exclamation-circle-fill"></i>{error}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            {/* Customer ID */}
            <div style={{ marginBottom: 16 }}>
              <label style={labelStyle}>Customer ID <span style={{ color: "#ef4444" }}>*</span></label>
              <input
                type="number" style={inputStyle} placeholder="e.g. 101"
                value={form.customerId} onChange={set("customerId")} min="1" required
                onFocus={e => e.target.style.borderColor = "#2563eb"}
                onBlur={e => e.target.style.borderColor = border}
              />
            </div>

            {/* Issue Type + Priority */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
              <div>
                <label style={labelStyle}>Issue Type</label>
                <select style={{ ...inputStyle, cursor: "pointer" }} value={form.issueType} onChange={set("issueType")}
                  onFocus={e => e.target.style.borderColor = "#2563eb"} onBlur={e => e.target.style.borderColor = border}>
                  {["TECHNICAL", "BILLING", "GENERAL", "ACCOUNT"].map(v => (
                    <option key={v} value={v} style={{ background: inputBg, color: text }}>{v}</option>
                  ))}
                </select>
              </div>
              <div>
                <label style={labelStyle}>Priority</label>
                <select style={{ ...inputStyle, cursor: "pointer" }} value={form.priority} onChange={set("priority")}
                  onFocus={e => e.target.style.borderColor = "#2563eb"} onBlur={e => e.target.style.borderColor = border}>
                  {["LOW", "MEDIUM", "HIGH", "CRITICAL"].map(v => (
                    <option key={v} value={v} style={{ background: inputBg, color: text }}>{v}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Description */}
            <div style={{ marginBottom: 16 }}>
              <label style={labelStyle}>Description <span style={{ color: "#ef4444" }}>*</span></label>
              <textarea
                style={{ ...inputStyle, resize: "vertical", minHeight: 90 }}
                placeholder="Describe the issue in detail..."
                value={form.description} onChange={set("description")} required
                onFocus={e => e.target.style.borderColor = "#2563eb"}
                onBlur={e => e.target.style.borderColor = border}
              />
            </div>

            {/* Submitted At */}
            <div style={{ marginBottom: 16 }}>
              <label style={labelStyle}>Submitted At <span style={{ color: "#ef4444" }}>*</span></label>
              <input
                type="datetime-local" style={inputStyle}
                value={form.submittedAt} onChange={set("submittedAt")} required
                onFocus={e => e.target.style.borderColor = "#2563eb"}
                onBlur={e => e.target.style.borderColor = border}
              />
            </div>

            {/* XML Preview */}
            <div style={{ marginBottom: 24 }}>
              <label style={labelStyle}>XML Payload Preview</label>
              <pre style={{
                background: darkMode ? "#0d0d1a" : "#f1f5f9",
                border: "1px solid " + border,
                borderRadius: 8,
                padding: "12px 14px",
                fontSize: 12,
                color: darkMode ? "#a89cff" : "#2563eb",
                lineHeight: 1.8,
                margin: 0,
                overflowX: "auto",
                fontFamily: "monospace",
              }}>
                {buildXml(form)}
              </pre>
            </div>

            {/* Buttons */}
            <div style={{ display: "flex", gap: 10 }}>
              <button
                type="submit" disabled={loading}
                style={{
                  flex: 1, padding: "12px",
                  background: loading ? "#94a3b8" : "linear-gradient(135deg, #2563eb, #7c3aed)",
                  border: "none", borderRadius: 10,
                  color: "#fff", fontWeight: 700, fontSize: 14,
                  cursor: loading ? "not-allowed" : "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                  boxShadow: loading ? "none" : "0 4px 12px rgba(37,99,235,0.35)",
                }}
              >
                {loading
                  ? <><Spinner /><span>Creating...</span></>
                  : <><i className="bi bi-send"></i> Submit Ticket</>
                }
              </button>
              <button
                type="button" onClick={onClose}
                style={{
                  flex: 1, padding: "12px",
                  background: "transparent",
                  border: "1px solid " + border,
                  borderRadius: 10, color: text,
                  fontWeight: 600, fontSize: 14, cursor: "pointer",
                  transition: "all 0.2s",
                }}
                onMouseEnter={e => e.currentTarget.style.background = darkMode ? "#334155" : "#f1f5f9"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                Cancel
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}
