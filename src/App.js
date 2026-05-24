import React, { useState, useEffect, useCallback } from "react";
import { useAuth } from "./context/AuthContext";
import { useToast } from "./context/ToastContext";
import ticketApi from "./api/ticketApi";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import TicketsPage from "./pages/TicketsPage";
import Sidebar from "./components/layout/Sidebar";
import Topbar from "./components/layout/Topbar";
import CreateTicketModal from "./components/tickets/CreateTicketModal";
import EditTicketModal from "./components/tickets/EditTicketModal";
import ViewTicketModal from "./components/tickets/ViewTicketModal";

export default function App() {
  const { user, isAdmin } = useAuth() || {};
  const { addToast } = useToast() || {};

  const [activePage, setActivePage]     = useState("tickets");
  const [tickets, setTickets]           = useState([]);
  const [ticketsLoading, setTicketsLoading] = useState(false);
  const [createOpen, setCreateOpen]     = useState(false);
  const [viewTicketId, setViewTicketId] = useState(null);
  const [editTicket, setEditTicket]     = useState(null);

  // Theme state — single source of truth
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") !== "light"
  );

  // Apply theme on mount
  useEffect(() => {
    applyTheme(darkMode);
  }, []);

  const applyTheme = (isDark) => {
    document.body.style.background = isDark ? "#0d0d16" : "#f0f4f8";
    document.body.style.color = isDark ? "#e2e8f0" : "#1e293b";
    document.body.style.transition = "background 0.3s, color 0.3s";
  };

  const handleThemeToggle = () => {
    const newDark = !darkMode;
    setDarkMode(newDark);
    localStorage.setItem("theme", newDark ? "dark" : "light");
    applyTheme(newDark);
  };

  const loadTickets = useCallback(async () => {
    if (!user) return;
    setTicketsLoading(true);
    try {
      const res = await ticketApi.getAll();
      setTickets(res.data);
    } catch (e) {
      if (addToast) addToast("Failed to load tickets", "error");
    } finally {
      setTicketsLoading(false);
    }
  }, [user, addToast]);

  useEffect(() => {
    if (user) {
      loadTickets();
      setActivePage(isAdmin ? "dashboard" : "tickets");
    }
  }, [user, isAdmin]);

  const handleDelete = useCallback(async (id) => {
    if (!isAdmin) { if (addToast) addToast("Only Admins can delete.", "error"); return; }
    if (!window.confirm("Delete ticket #" + id + "?")) return;
    try {
      await ticketApi.delete(id);
      if (addToast) addToast("Ticket #" + id + " deleted.", "info");
      loadTickets();
    } catch (e) {
      if (addToast) addToast("Delete failed", "error");
    }
  }, [addToast, loadTickets, isAdmin]);

  const handleNavigate = (page) => {
    if (page === "create") { setCreateOpen(true); return; }
    if (page === "dashboard" && !isAdmin) return;
    setActivePage(page);
  };

  if (!user) return <LoginPage />;

  const PAGE_META = {
    dashboard: { title: "Dashboard", subtitle: "Overview" },
    tickets:   { title: "All",       subtitle: "Tickets"  },
  };
  const { title, subtitle } = PAGE_META[activePage] || PAGE_META.tickets;

  // Theme colors passed as object to all components
  const T = {
    dark: darkMode,
    pageBg:   darkMode ? "#0d0d16"  : "#f0f4f8",
    sideBg:   darkMode ? "#0f172a"  : "#ffffff",
    topBg:    darkMode ? "#0f172a"  : "#ffffff",
    cardBg:   darkMode ? "#1e293b"  : "#ffffff",
    theadBg:  darkMode ? "#0f172a"  : "#f8fafc",
    border:   darkMode ? "#1e293b"  : "#e2e8f0",
    text:     darkMode ? "#e2e8f0"  : "#1e293b",
    subText:  darkMode ? "#94a3b8"  : "#64748b",
    muted:    darkMode ? "#64748b"  : "#94a3b8",
    hoverRow: darkMode ? "#334155"  : "#f1f5f9",
    hoverNav: darkMode ? "#1e293b"  : "#f1f5f9",
    inputBg:  darkMode ? "#0f172a"  : "#f8fafc",
    shadow:   darkMode ? "0 2px 8px rgba(0,0,0,0.3)" : "0 2px 8px rgba(0,0,0,0.06)",
  };

  return (
    <div style={{ minHeight: "100vh", background: T.pageBg, display: "flex", transition: "background 0.3s" }}>
      <Sidebar activePage={activePage} onNavigate={handleNavigate} T={T} />
      <div style={{ marginLeft: 240, flex: 1, display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Topbar title={title} subtitle={subtitle} onNewTicket={() => setCreateOpen(true)} T={T} onThemeToggle={handleThemeToggle} />
        <main style={{ flex: 1 }}>
          {activePage === "dashboard" && isAdmin && (
            <DashboardPage tickets={tickets} loading={ticketsLoading} onView={id => setViewTicketId(id)} onEdit={t => setEditTicket(t)} onDelete={handleDelete} onRefresh={loadTickets} T={T} />
          )}
          {activePage === "tickets" && (
            <TicketsPage tickets={tickets} loading={ticketsLoading} onView={id => setViewTicketId(id)} onEdit={t => setEditTicket(t)} onDelete={handleDelete} onRefresh={loadTickets} onNew={() => setCreateOpen(true)} T={T} />
          )}
        </main>
      </div>
      <CreateTicketModal show={createOpen} onClose={() => setCreateOpen(false)} onSuccess={loadTickets} />
      <EditTicketModal show={!!editTicket} onClose={() => setEditTicket(null)} onSuccess={loadTickets} ticket={editTicket} />
      <ViewTicketModal show={viewTicketId !== null} onClose={() => setViewTicketId(null)} ticketId={viewTicketId} onEdit={t => { setViewTicketId(null); setEditTicket(t); }} onDelete={id => { setViewTicketId(null); handleDelete(id); }} />
    </div>
  );
}
