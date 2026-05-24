import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import Spinner from "../ui/Spinner";

export default function LoginForm({ theme }) {
  const { login, loading, error, clearError } = useAuth() || {};
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [role, setRole]         = useState("AGENT");
  const [errors, setErrors]     = useState({});

  const T = theme || {
    inputBg: "#f8fafc", inputBorder: "#e2e8f0",
    inputColor: "#1e293b", text: "#1e293b", subText: "#64748b", dark: false,
  };

  const validate = () => {
    const e = {};
    if (!username.trim()) e.username = "Username is required";
    if (!password) e.password = "Password is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    if (clearError) clearError();
    if (login) await login(username, password);
  };

  const inputWrap = {
    width: "100%",
    display: "flex",
    alignItems: "center",
    background: T.inputBg,
    border: "1px solid " + T.inputBorder,
    borderRadius: 10,
    overflow: "hidden",
    transition: "border-color 0.2s",
  };

  const iconStyle = {
    padding: "0 12px",
    fontSize: 16,
    color: T.dark ? "#60a5fa" : "#2563eb",
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
  };

  const inputStyle = {
    flex: 1,
    background: "transparent",
    border: "none",
    outline: "none",
    color: T.inputColor,
    fontSize: 14,
    padding: "11px 12px 11px 0",
  };

  const labelStyle = {
    display: "block",
    fontSize: 11,
    fontWeight: 700,
    color: T.subText,
    marginBottom: 7,
    textTransform: "uppercase",
    letterSpacing: "0.07em",
  };

  const focusBorder = (el) => el.parentElement.style.borderColor = "#2563eb";
  const blurBorder  = (el, err) => el.parentElement.style.borderColor = err ? "#ef4444" : T.inputBorder;

  return (
    <form onSubmit={handleSubmit}>
      {error && (
        <div style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.25)", borderRadius: 10, padding: "10px 14px", color: "#ef4444", fontSize: 13, marginBottom: 18, display: "flex", alignItems: "center", gap: 8 }}>
          <i className="bi bi-exclamation-circle-fill"></i> {error}
        </div>
      )}

      {/* Role Selector */}
      <div style={{ marginBottom: 18 }}>
        <label style={labelStyle}>Login As</label>
        <div style={{ display: "flex", gap: 8 }}>
          {[{ id: "AGENT", label: "Support Agent", icon: "bi-headset" }, { id: "ADMIN", label: "Administrator", icon: "bi-shield-check" }].map(r => (
            <button key={r.id} type="button" onClick={() => setRole(r.id)}
              style={{
                flex: 1, padding: "9px 8px",
                border: "1px solid " + (role === r.id ? "#2563eb" : T.inputBorder),
                borderRadius: 10,
                background: role === r.id ? "rgba(37,99,235,0.1)" : "transparent",
                color: role === r.id ? "#2563eb" : T.subText,
                fontWeight: 600, fontSize: 12, cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
                transition: "all 0.2s",
              }}>
              <i className={"bi " + r.icon}></i> {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* Username */}
      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Username</label>
        <div style={{ ...inputWrap, borderColor: errors.username ? "#ef4444" : T.inputBorder }}>
          <span style={iconStyle}><i className="bi bi-person-fill"></i></span>
          <input
            type="text"
            style={inputStyle}
            placeholder="Enter your username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            onFocus={e => focusBorder(e.target)}
            onBlur={e => blurBorder(e.target, errors.username)}
          />
        </div>
        {errors.username && <div style={{ color: "#ef4444", fontSize: 12, marginTop: 4 }}><i className="bi bi-exclamation-triangle-fill me-1"></i>{errors.username}</div>}
      </div>

      {/* Password */}
      <div style={{ marginBottom: 24 }}>
        <label style={labelStyle}>Password</label>
        <div style={{ ...inputWrap, borderColor: errors.password ? "#ef4444" : T.inputBorder }}>
          <span style={iconStyle}><i className="bi bi-lock-fill"></i></span>
          <input
            type={showPass ? "text" : "password"}
            style={inputStyle}
            placeholder="Enter your password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onFocus={e => focusBorder(e.target)}
            onBlur={e => blurBorder(e.target, errors.password)}
          />
          <button type="button" onClick={() => setShowPass(!showPass)}
            style={{ background: "none", border: "none", padding: "0 12px", color: T.subText, cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center" }}>
            <i className={"bi " + (showPass ? "bi-eye-slash" : "bi-eye")}></i>
          </button>
        </div>
        {errors.password && <div style={{ color: "#ef4444", fontSize: 12, marginTop: 4 }}><i className="bi bi-exclamation-triangle-fill me-1"></i>{errors.password}</div>}
      </div>

      {/* Submit */}
      <button type="submit" disabled={loading} style={{
        width: "100%", padding: "13px",
        background: loading ? "#94a3b8" : "linear-gradient(135deg, #2563eb, #7c3aed)",
        border: "none", borderRadius: 12,
        color: "#fff", fontWeight: 700, fontSize: 15,
        cursor: loading ? "not-allowed" : "pointer",
        display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
        boxShadow: loading ? "none" : "0 4px 15px rgba(37,99,235,0.35)",
        transition: "all 0.2s",
      }}>
        {loading
          ? <><Spinner /><span>Signing in...</span></>
          : <><i className="bi bi-box-arrow-in-right"></i> Sign In</>
        }
      </button>
    </form>
  );
}
