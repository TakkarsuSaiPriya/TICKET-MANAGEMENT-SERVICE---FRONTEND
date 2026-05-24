import React, { useState } from "react";
import LoginForm from "../components/auth/LoginForm";
import RegisterForm from "../components/auth/RegisterForm";

export default function LoginPage() {
  const [activeTab, setActiveTab] = useState("login");
  const [flashMsg, setFlashMsg]   = useState("");
  const [darkMode, setDarkMode]   = useState(
    () => localStorage.getItem("theme") !== "light"
  );

  const handleRegisterSuccess = (msg) => {
    setFlashMsg(msg);
    setActiveTab("login");
  };

  const toggleTheme = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem("theme", newMode ? "dark" : "light");
    document.body.style.background = newMode ? "#0d0d16" : "#f0f4f8";
  };

  const pageBg  = darkMode ? "#0d0d16" : "#f0f4f8";
  const cardBg  = darkMode ? "#1e293b" : "#ffffff";
  const border  = darkMode ? "#334155" : "#e2e8f0";
  const text    = darkMode ? "#e2e8f0" : "#1e293b";
  const subText = darkMode ? "#94a3b8" : "#64748b";
  const tabBg   = darkMode ? "#0f172a" : "#f1f5f9";

  const theme = {
    dark: darkMode,
    cardBg, border, text, subText,
    inputBg:     darkMode ? "#0f172a" : "#f8fafc",
    inputBorder: darkMode ? "#334155" : "#e2e8f0",
    inputColor:  darkMode ? "#e2e8f0" : "#1e293b",
    iconColor:   darkMode ? "#60a5fa" : "#2563eb",
  };

  return (
    <div style={{ minHeight: "100vh", background: pageBg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 16, transition: "background 0.3s", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>

      {/* Theme Toggle */}
      <button onClick={toggleTheme} style={{
        position: "fixed", top: 20, right: 20,
        background: cardBg, border: "1px solid " + border,
        borderRadius: 10, padding: "8px 16px", color: text,
        cursor: "pointer", fontSize: 13, fontWeight: 600,
        display: "flex", alignItems: "center", gap: 8,
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)", zIndex: 999,
      }}>
        {darkMode
          ? <><i className="bi bi-sun-fill" style={{ color: "#f59e0b" }}></i> Light Mode</>
          : <><i className="bi bi-moon-fill" style={{ color: "#6366f1" }}></i> Dark Mode</>
        }
      </button>

      <div style={{ width: "100%", maxWidth: 460 }}>

        {/* Logo + Title */}
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{
            width: 72, height: 72,
            background: "linear-gradient(135deg, #2563eb, #7c3aed)",
            borderRadius: 22,
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 16px",
            boxShadow: "0 8px 24px rgba(37,99,235,0.35)",
          }}>
            <i className="bi bi-headset" style={{ color: "#ffffff", fontSize: 32 }}></i>
          </div>
          <h1 style={{ fontWeight: 800, fontSize: 32, color: text, margin: 0, letterSpacing: "-0.5px", lineHeight: 1 }}>
            Ticket<span style={{ color: "#2563eb" }}>Flow</span>
          </h1>
          <p style={{ color: subText, fontSize: 13, margin: "8px 0 0" }}>
            Enterprise Support Management System
          </p>
        </div>

        {/* Card */}
        <div style={{
          background: cardBg,
          border: "1px solid " + border,
          borderRadius: 20,
          padding: "28px 32px",
          boxShadow: darkMode ? "0 20px 40px rgba(0,0,0,0.5)" : "0 20px 40px rgba(0,0,0,0.08)",
        }}>

          {/* Tabs */}
          <div style={{ display: "flex", background: tabBg, borderRadius: 12, padding: 4, marginBottom: 24, border: "1px solid " + border }}>
            {[
              { id: "login",    label: "Sign In",  icon: "bi-box-arrow-in-right" },
              { id: "register", label: "Register", icon: "bi-person-plus" },
            ].map(tab => (
              <button key={tab.id}
                onClick={() => { setActiveTab(tab.id); setFlashMsg(""); }}
                style={{
                  flex: 1, padding: "10px", border: "none", borderRadius: 9,
                  background: activeTab === tab.id ? "#2563eb" : "transparent",
                  color: activeTab === tab.id ? "#fff" : subText,
                  fontWeight: 700, fontSize: 13, cursor: "pointer",
                  transition: "all 0.2s",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
                  boxShadow: activeTab === tab.id ? "0 2px 8px rgba(37,99,235,0.4)" : "none",
                }}>
                <i className={"bi " + tab.icon}></i>{tab.label}
              </button>
            ))}
          </div>

          {flashMsg && (
            <div style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)", borderRadius: 10, padding: "10px 14px", color: "#10b981", fontSize: 13, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
              <i className="bi bi-check-circle-fill"></i>{flashMsg}
            </div>
          )}

          {activeTab === "login"
            ? <LoginForm theme={theme} />
            : <RegisterForm theme={theme} onSuccess={handleRegisterSuccess} />
          }
        </div>
      </div>
    </div>
  );
}
