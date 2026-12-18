import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Activity, CalendarDays, Clock, FileText, History, Home, LogOut, MessageCircle, Search, ShieldCheck, UserRound, Lock } from 'lucide-react';
import Brand from './Brand';
import Avatar from '../ui/Avatar';

const NAVS = {
  patient: [
    ['Dashboard', '/patient/dashboard', Home],
    ['AI Consultation', '/patient/consult', MessageCircle],
    ['History', '/patient/history', History],
    ['Find Doctors', '/patient/doctors', Search],
    ['Appointments', '/patient/appointments', CalendarDays],
    ['Reports Vault', '/patient/reports', FileText],
    ['Privacy & Consent', '/patient/privacy', Lock],
    ['Profile', '/patient/profile', UserRound],
  ],
  doctor: [
    ['Dashboard', '/doctor/dashboard', Home],
    ['Appointments', '/doctor/appointments', CalendarDays],
    ['Profile & Availability', '/doctor/profile', Clock],
  ],
  admin: [
    ['Verification Queue', '/admin/verification', ShieldCheck],
    ['AI Audit Monitor', '/admin/audit', Activity],
  ],
};

export default function Sidebar({ session, open, close, onLogout }) {
  const { pathname } = useLocation();
  return (
    <>
      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <Link to="/" className="side-brand" onClick={close}>
          <Brand />
        </Link>
        <nav>
          {NAVS[session.role].map(([label, path, Icon]) => (
            <Link key={path} to={path} onClick={close} className={`nav-link ${pathname.startsWith(path) ? 'active' : ''}`}>
              <Icon size={18} />
              <span>{label}</span>
            </Link>
          ))}
        </nav>
        <div className="side-bottom">
          <div className="user-chip">
            <Avatar name={session.name} />
            <div>
              <strong>{session.name}</strong>
              <small className="capitalize">{session.role}</small>
            </div>
          </div>
          <button className="logout" onClick={onLogout}>
            <LogOut size={16} /> Sign out
          </button>
        </div>
      </aside>
      {open && <div className="scrim" onClick={close} />}
    </>
  );
}
