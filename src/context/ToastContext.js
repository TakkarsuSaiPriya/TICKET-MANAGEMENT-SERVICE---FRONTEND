import React, { createContext, useContext, useState, useCallback } from 'react';
const ToastContext = createContext(null);
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const addToast = useCallback((message, type = 'info') => { const id = Date.now() + Math.random(); setToasts((prev) => [...prev, { id, message, type }]); setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 4000); }, []);
  const removeToast = useCallback((id) => { setToasts((prev) => prev.filter((t) => t.id !== id)); }, []);
  const mapType = (type) => ({ success: 'success', error: 'danger', warn: 'warning', info: 'primary' }[type] || 'primary');
  const toastIcon = (type) => ({ success: 'bi-check-circle-fill', error: 'bi-x-circle-fill', warn: 'bi-exclamation-triangle-fill', info: 'bi-info-circle-fill' }[type] || 'bi-info-circle-fill');
  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div className="position-fixed bottom-0 end-0 p-3" style={{ zIndex: 9999 }}>
        {toasts.map((t) => (
          <div key={t.id} className={`toast show align-items-center text-bg-${mapType(t.type)} border-0 mb-2`} style={{ minWidth: 260 }}>
            <div className="d-flex">
              <div className="toast-body d-flex align-items-center gap-2"><i className={`bi ${toastIcon(t.type)}`}></i>{t.message}</div>
              <button type="button" className="btn-close btn-close-white me-2 m-auto" onClick={() => removeToast(t.id)} />
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
export function useToast() { return useContext(ToastContext); }
