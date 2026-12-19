import React, { useState } from 'react';
import { Navigate, Outlet, useNavigate } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Brand from './Brand';
import Sidebar from './Sidebar';

/** Authenticated shell. `role` restricts access to one portal. */
export default function AppLayout({ role }) {
  const { session, signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const nav = useNavigate();

  if (!session) return <Navigate to="/login" replace />;
  if (session.role !== role) return <Navigate to={`/${session.role}`} replace />;

  return (
    <div className="min-h-screen">
      <Sidebar
        session={session}
        open={open}
        close={() => setOpen(false)}
        onLogout={() => {
          signOut();
          nav('/login');
        }}
      />
      <div className="min-h-screen md:ml-[205px] lg:ml-56">
        <header className="flex h-[58px] items-center gap-3.5 bg-brand-900 px-[18px] text-white md:hidden">
          <button className="text-inherit" onClick={() => setOpen(!open)} aria-label="Menu">
            <Menu />
          </button>
          <Brand />
        </header>
        <div className="mx-auto max-w-[1440px] px-[17px] pb-[45px] pt-[25px] md:px-[26px] md:pb-[60px] md:pt-8 lg:px-11 lg:pt-[42px]">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
