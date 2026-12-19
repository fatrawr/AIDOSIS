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
      <aside
        className={`fixed inset-y-0 left-0 z-20 flex w-[205px] flex-col bg-brand-900 px-[13px] pb-[18px] pt-[25px] text-[#e8f5f4] transition-transform lg:w-56 ${
          open ? 'max-md:translate-x-0' : 'max-md:-translate-x-full'
        }`}
      >
        <Link to="/" className="px-[13px] pb-[38px]" onClick={close}>
          <Brand />
        </Link>
        <nav className="grid gap-[7px]">
          {NAVS[session.role].map(([label, path, Icon]) => (
            <Link
              key={path}
              to={path}
              onClick={close}
              className={`flex items-center gap-3 rounded-[9px] p-3 text-[13px] transition ${
                pathname.startsWith(path) ? 'bg-[#24596a] text-white' : 'text-[#c4d7dc] hover:bg-[#24596a] hover:text-white'
              }`}
            >
              <Icon size={18} />
              <span>{label}</span>
            </Link>
          ))}
        </nav>
        <div className="mt-auto">
          <div className="mb-2.5 flex items-center gap-2.5 rounded-[10px] bg-[#204f60] p-2.5">
            <Avatar name={session.name} />
            <div>
              <strong className="block text-xs">{session.name}</strong>
              <small className="mt-[3px] block text-[11px] capitalize text-[#b8d1d5]">{session.role}</small>
            </div>
          </div>
          <button className="flex items-center gap-[9px] px-3 py-2 text-xs text-[#c7d9dc]" onClick={onLogout}>
            <LogOut size={16} /> Sign out
          </button>
        </div>
      </aside>
      {open && <div className="fixed inset-0 z-[19] bg-[#102f3c70] md:hidden" onClick={close} />}
    </>
  );
}
