import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import Spinner from "../ui/Spinner";

export default function RegisterForm({ theme, onSuccess }) {
  const { register, loading, error, clearError } = useAuth() || {};
  const [email, setEmail]                     = useState("");
  const [username, setUsername]               = useState("");
  const [password, setPassword]               = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole]                       = useState("AGENT");
  const [showPass, setShowPass]               = useState(false);
  const [showConfirm, setShowConfirm]         = useState(false);
  const [errors, setErrors]                   = useState({});

  const T = theme || {
    inputBg: "#f8fafc", inputBorder: "#e2e8f0",
    inputColor: "#1e293b", text: "#1e293b", subText: "#64748b",
    dark: false, iconColor: "#2563eb",
  };

  const validateEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

  const rules = [
    { test: (p) => p.length >= 8,          label: "At least 8 characters" },
    { test: (p) => /[A-Z]/.test(p),        label: "One uppercase letter (A-Z)" },
    { test: (p) => /[0-9]/.test(p),        label: "One number (0-9)" },
    { test: (p) => /[!@#$%^&*]/.test(p),  label: "One special character (!@#$%^&*)" },
  ];

  const getStrength = () => {
    const count = rules.filter(r => r.test(password)).length;
    if (count <= 1) return { label: "Weak",   color: "#ef4444", width: "25%" };
    if (count === 2) return { label: "Fair",   color: "#f59e0b", width: "50%" };
    if (count === 3) return { label: "Good",   color: "#3b82f6", width: "75%" };
    return              { label: "Strong", color: "#10b981", width: "100%" };
  };

  const validate = () => {
    const e = {};
    if (!email.trim()) e.email = "Email is required";
    else if (!validateEmail(email)) e.email = "Enter a valid email";
    if (!username.trim()) e.username = "Username is required";
    else if (username.length < 3) e.username = "Min 3 characters";
    if (!password) e.password = "Password is required";
    else if (rules.some(r => !r.test(password))) e.password = "Password does not meet requirements";
    if (!confirmPassword) e.confirmPassword = "Please confirm password";
    else if (password !== confirmPassword) e.confirmPassword = "Passwords do not match";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    if (clearError) clearError();
    if (register) {
      const result = await register(email, username, password, role);
      if (result && result.success) {
        onSuccess("Account created! Please sign in.");
        setEmail(""); setUsername(""); setPassword(""); setConfirmPassword("");
      }
    }
  };

  const inputWrap = (hasError, isValid) => ({
    width: "100%", display: "flex", alignItems: "center",
    background: T.inputBg,
    border: "1px solid " + (hasError ? "#ef4444" : isValid ? "#10b981" : T.inputBorder),
    borderRadius: 10, overflow: "hidden", transition: "border-color 0.2s",
  });

  const iconStyle = {
    padding: "0 12px", fontSize: 16,
    color: T.iconColor || "#2563eb",
    flexShrink: 0, display: "flex", alignItems: "center",
  };

  const inputStyle = {
    flex: 1, background: "transparent", border: "none",
    outline: "none", color: T.inputColor, fontSize: 14,
    padding: "11px 12px 11px 0",
  };

  const labelStyle = {
    display: "block", fontSize: 11, fontWeight: 700,
    color: T.subText, marginBottom: 7,
    textTransform: "uppercase", letterSpacing: "0.07em",
  };

  const strength = password ? getStrength() : null;

  const focusBorder  = (el) => el.closest("[data-wrap]").style.borderColor = "#2563eb";
  const blurBorder   = (el, err, valid) => el.closest("[data-wrap]").style.borderColor = err ? "#ef4444" : valid ? "#10b981" : T.inputBorder;

  return (
    <form onSubmit={handleSubmit}>
      {error && (
        <div style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.25)", borderRadius: 10, padding: "10px 14px", color: "#ef4444", fontSize: 13, marginBottom: 18, display: "flex", alignItems: "center", gap: 8 }}>
          <i className="bi bi-exclamation-circle-fill"></i>{error}
        </div>
      )}

      {/* Role */}
      <div style={{ marginBottom: 18 }}>
        <label style={labelStyle}>Register As</label>
        <div style={{ display: "flex", gap: 8 }}>
          {[{ id: "AGENT", label: "Support Agent", icon: "bi-headset" }, { id: "ADMIN", label: "Administrator", icon: "bi-shield-check" }].map(r => (
            <button key={r.id} type="button" onClick={() => setRole(r.id)}
              style={{ flex: 1, padding: "9px 8px", border: "1px solid " + (role === r.id ? "#2563eb" : T.inputBorder), borderRadius: 10, background: role === r.id ? "rgba(37,99,235,0.1)" : "transparent", color: role === r.id ? "#2563eb" : T.subText, fontWeight: 600, fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, transition: "all 0.2s" }}>
              <i className={"bi " + r.icon}></i>{r.label}
            </button>
          ))}
        </div>
      </div>

      {/* Email */}
      <div style={{ marginBottom: 14 }}>
        <label style={labelStyle}>Email Address</label>
        <div data-wrap style={inputWrap(errors.email, validateEmail(email) && email.length > 0)}>
          <span style={iconStyle}><i className="bi bi-envelope-fill"></i></span>
          <input type="email" style={inputStyle} placeholder="you@example.com" value={email}
            onChange={e => setEmail(e.target.value)}
            onFocus={e => focusBorder(e.target)}
            onBlur={e => blurBorder(e.target, errors.email, validateEmail(email))} />
          {validateEmail(email) && <span style={{ padding: "0 12px", color: "#10b981", fontSize: 16 }}><i className="bi bi-check-circle-fill"></i></span>}
        </div>
        {errors.email && <div style={{ color: "#ef4444", fontSize: 12, marginTop: 4 }}>{errors.email}</div>}
      </div>

      {/* Username */}
      <div style={{ marginBottom: 14 }}>
        <label style={labelStyle}>Username</label>
        <div data-wrap style={inputWrap(errors.username, username.length >= 3)}>
          <span style={iconStyle}><i className="bi bi-person-fill"></i></span>
          <input type="text" style={inputStyle} placeholder="Choose a username" value={username}
            onChange={e => setUsername(e.target.value)}
            onFocus={e => focusBorder(e.target)}
            onBlur={e => blurBorder(e.target, errors.username, username.length >= 3)} />
          {username.length >= 3 && <span style={{ padding: "0 12px", color: "#10b981", fontSize: 16 }}><i className="bi bi-check-circle-fill"></i></span>}
        </div>
        {errors.username && <div style={{ color: "#ef4444", fontSize: 12, marginTop: 4 }}>{errors.username}</div>}
      </div>

      {/* Password */}
      <div style={{ marginBottom: 14 }}>
        <label style={labelStyle}>Password</label>
        <div data-wrap style={inputWrap(errors.password, false)}>
          <span style={iconStyle}><i className="bi bi-lock-fill"></i></span>
          <input type={showPass ? "text" : "password"} style={inputStyle} placeholder="Create a strong password" value={password}
            onChange={e => setPassword(e.target.value)}
            onFocus={e => focusBorder(e.target)}
            onBlur={e => blurBorder(e.target, errors.password, false)} />
          <button type="button" onClick={() => setShowPass(!showPass)} style={{ background: "none", border: "none", padding: "0 12px", color: T.subText, cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center" }}>
            <i className={"bi " + (showPass ? "bi-eye-slash" : "bi-eye")}></i>
          </button>
        </div>
        {errors.password && <div style={{ color: "#ef4444", fontSize: 12, marginTop: 4 }}>{errors.password}</div>}

        {/* Strength bar */}
        {password && (
          <div style={{ marginTop: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <span style={{ fontSize: 11, color: T.subText }}>Password Strength</span>
              <span style={{ fontSize: 11, fontWeight: 700, color: strength.color }}>{strength.label}</span>
            </div>
            <div style={{ height: 4, background: T.inputBorder, borderRadius: 4 }}>
              <div style={{ height: "100%", width: strength.width, background: strength.color, borderRadius: 4, transition: "width 0.3s" }} />
            </div>
          </div>
        )}

        {/* Rules */}
        {password && (
          <div style={{ marginTop: 10, padding: "10px 14px", background: T.inputBg, borderRadius: 8, border: "1px solid " + T.inputBorder }}>
            {rules.map((rule, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: rule.test(password) ? "#10b981" : T.subText, marginBottom: i < rules.length - 1 ? 5 : 0 }}>
                <i className={"bi " + (rule.test(password) ? "bi-check-circle-fill" : "bi-circle")} style={{ fontSize: 13 }}></i>
                {rule.label}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Confirm Password */}
      <div style={{ marginBottom: 24 }}>
        <label style={labelStyle}>Confirm Password</label>
        <div data-wrap style={inputWrap(errors.confirmPassword, confirmPassword && confirmPassword === password)}>
          <span style={iconStyle}><i className="bi bi-lock-fill"></i></span>
          <input type={showConfirm ? "text" : "password"} style={inputStyle} placeholder="Re-enter your password" value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
            onFocus={e => focusBorder(e.target)}
            onBlur={e => blurBorder(e.target, errors.confirmPassword, confirmPassword === password)} />
          <button type="button" onClick={() => setShowConfirm(!showConfirm)} style={{ background: "none", border: "none", padding: "0 12px", color: T.subText, cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center" }}>
            <i className={"bi " + (showConfirm ? "bi-eye-slash" : "bi-eye")}></i>
          </button>
        </div>
        {errors.confirmPassword && <div style={{ color: "#ef4444", fontSize: 12, marginTop: 4 }}>{errors.confirmPassword}</div>}
        {confirmPassword && confirmPassword === password && (
          <div style={{ color: "#10b981", fontSize: 12, marginTop: 4, display: "flex", alignItems: "center", gap: 4 }}>
            <i className="bi bi-check-circle-fill"></i> Passwords match
          </div>
        )}
      </div>

      <button type="submit" disabled={loading} style={{
        width: "100%", padding: "13px",
        background: loading ? "#94a3b8" : "linear-gradient(135deg, #10b981, #2563eb)",
        border: "none", borderRadius: 12, color: "#fff",
        fontWeight: 700, fontSize: 15, cursor: loading ? "not-allowed" : "pointer",
        display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
        boxShadow: loading ? "none" : "0 4px 15px rgba(16,185,129,0.35)",
        transition: "all 0.2s",
      }}>
        {loading
          ? <><Spinner /><span>Creating account...</span></>
          : <><i className="bi bi-person-check"></i> Create Account</>
        }
      </button>
    </form>
  );
}
