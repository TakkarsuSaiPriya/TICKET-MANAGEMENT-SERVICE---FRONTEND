import React, { createContext, useContext, useState, useCallback } from "react";
import authApi from "../api/authApi";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(() => localStorage.getItem("username") || null);
  const [token, setToken]     = useState(() => localStorage.getItem("jwt_token") || null);
  const [role, setRole]       = useState(() => localStorage.getItem("role") || null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");

  const login = useCallback(async (username, password) => {
    setLoading(true);
    setError("");
    try {
      const res = await authApi.login({ username, password });
      const jwt = res.data;

      localStorage.setItem("jwt_token", jwt);
      localStorage.setItem("username", username);

      let userRole = "AGENT";
      try {
        const payload = JSON.parse(atob(jwt.split(".")[1]));
        userRole = payload.role || "AGENT";
      } catch (e) {
        userRole = "AGENT";
      }

      localStorage.setItem("role", userRole);
      setToken(jwt);
      setUser(username);
      setRole(userRole);
      return { success: true, role: userRole };
    } catch (e) {
      setError(e.response?.data || "Invalid username or password.");
      return { success: false };
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (email, username, password, userRole) => {
    setLoading(true);
    setError("");
    try {
      const res = await authApi.register({ email, username, password, role: userRole });
      return { success: true, message: res.data };
    } catch (e) {
      setError(e.response?.data || "Registration failed.");
      return { success: false };
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("jwt_token");
    localStorage.removeItem("username");
    localStorage.removeItem("role");
    setToken(null);
    setUser(null);
    setRole(null);
  }, []);

  const clearError = useCallback(() => setError(""), []);

  const isAdmin = role === "ADMIN";
  const isAgent = role === "AGENT";

  return (
    <AuthContext.Provider value={{ user, token, role, isAdmin, isAgent, loading, error, login, register, logout, clearError }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
