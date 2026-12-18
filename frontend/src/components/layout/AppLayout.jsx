import React, { useState } from 'react';
import { Navigate, Outlet, useNavigate } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Brand from './Brand';
import Sidebar from './Sidebar';
import '../../styles/layout.css';
import '../../styles/components.css';

/** Authenticated shell. `role` restricts access to one portal. */
export default function AppLayout({ role }) {
  const { session, signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const nav = useNavigate();

  if (!session) return <Navigate to="/login" replace />;
  if (session.role !== role) return <Navigate to={`/${session.role}`} replace />;

  return (
    <div className="app-shell">
      <Sidebar
        session={session}
        open={open}
        close={() => setOpen(false)}
        onLogout={() => {
          signOut();
          nav('/login');
        }}
      />
      <div className="main-area">
        <header className="mobile-head">
          <button className="icon-btn" onClick={() => setOpen(!open)} aria-label="Menu">
            <Menu />
          </button>
          <Brand />
        </header>
        <div className="page-wrap">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
