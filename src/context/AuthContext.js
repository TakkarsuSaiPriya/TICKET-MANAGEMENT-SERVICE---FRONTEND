import React, { createContext, useContext, useState, useCallback } from 'react';
import authApi from '../api/authApi';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(() => localStorage.getItem('username') || null);
  const [token, setToken]     = useState(() => localStorage.getItem('jwt_token') || null);
  const [isAdmin, setIsAdmin] = useState(() => localStorage.getItem('role') === 'ADMIN');
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');

  const login = useCallback(async (username, password) => {
    setLoading(true);
    setError('');
    try {
      const res = await authApi.login({ username, password });
      const jwt = res.data;
      localStorage.setItem('jwt_token', jwt);
      localStorage.setItem('username', username);
      setToken(jwt);
      setUser(username);
      return { success: true };
    } catch (e) {
      const msg = e.response?.data || 'Login failed. Check your credentials.';
      setError(msg);
      return { success: false };
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (email, username, password, role) => {
    setLoading(true);
    setError('');
    try {
      const res = await authApi.register({ email, username, password, role });
      return { success: true, message: res.data };
    } catch (e) {
      const msg = e.response?.data || 'Registration failed.';
      setError(msg);
      return { success: false };
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('username');
    localStorage.removeItem('role');
    setToken(null);
    setUser(null);
    setIsAdmin(false);
  }, []);

  const clearError = useCallback(() => setError(''), []);

  return (
    <AuthContext.Provider value={{ user, token, isAdmin, loading, error, login, register, logout, clearError }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
