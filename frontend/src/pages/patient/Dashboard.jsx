import React from 'react';
import { Link } from 'react-router-dom';
import { Bell, CalendarDays, CheckCircle2, ChevronRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import useQuery from '../../hooks/useQuery';
import { getOverview } from '../../services/patientService';
import { firstName, formatDateTime, severityTone } from '../../lib/format';
import Async from '../../components/ui/Async';
import Card from '../../components/ui/Card';
import PageTitle from '../../components/ui/PageTitle';
import Stat from '../../components/ui/Stat';
import Tag from '../../components/ui/Tag';
import Logo from '../../components/ui/Logo';
import { cardTitle, linkCls, rowCls, rowMeta, statsGrid } from '../../components/ui/styles';
import { buttonClass } from '../../components/ui/Button';

export default function PatientDashboard() {
  const { session } = useAuth();
  const q = useQuery(getOverview);

  return (
    <>
      <PageTitle title={`Hello, ${firstName(session.name)}`} subtitle="Here is your health at a glance." />
      <div className="relative mb-[25px] flex min-h-[175px] items-center justify-between overflow-hidden rounded-[14px] bg-brand-600 p-6 text-white md:min-h-[184px] md:px-[34px] md:py-[30px]">
        <div>
          <h2 className="mb-[7px] font-display text-2xl font-bold">How are you feeling today?</h2>
          <p className="mb-[22px] text-[13px] text-[#d3ecea]">Tell AIDOSIS your symptoms in your own words.</p>
          <Link to="/patient/consult" className={buttonClass('light')}>Start symptom check</Link>
        </div>
        <span className="absolute right-0 top-2.5 text-[#ffffff1b] md:right-[35px]"><Logo size={180} className="max-md:h-[130px] max-md:w-[130px]" /></span>
      </div>
      <Async q={q}>
        {(d) => (
          <>
            <div className={statsGrid}>
              <Stat label="UPCOMING" icon={CalendarDays} tone="mint" value={d.upcoming_appointments?.[0]?.doctor_name || 'None scheduled'} sub={formatDateTime(d.upcoming_appointments?.[0]?.scheduled_at)} />
              <Stat label="LATEST SUMMARY" icon={CheckCircle2} tone="green" value={d.recent_consultations?.[0]?.title || 'No consultations yet'} sub={d.recent_consultations?.[0]?.summary} />
              <Stat label="NOTIFICATIONS" icon={Bell} tone="blue" value={d.notifications?.length ?? 0} sub="Unread" />
            </div>
            <Card>
              <div className="mb-2.5 flex items-center justify-between [&_h3]:mb-0">
                <h3 className={cardTitle}>Upcoming appointments</h3>
                <Link to="/patient/appointments" className={linkCls}>View all <ChevronRight size={15} /></Link>
              </div>
              {(d.upcoming_appointments || []).map((a) => (
                <div className={rowCls} key={a.id}>
                  <strong>{a.doctor_name}</strong>
                  <span className={rowMeta}>{formatDateTime(a.scheduled_at)}</span>
                </div>
              ))}
            </Card>
            <Card>
              <div className="mb-2.5 flex items-center justify-between [&_h3]:mb-0">
                <h3 className={cardTitle}>Recent consultation summaries</h3>
                <Link to="/patient/history" className={linkCls}>History <ChevronRight size={15} /></Link>
              </div>
              {(d.recent_consultations || []).map((c) => (
                <Link className={rowCls} key={c.id} to={`/patient/history/${c.id}`}>
                  <Tag tone={severityTone(c.severity)}>{c.severity}</Tag>
                  <strong>{c.title}</strong>
                  <span className={rowMeta}>{formatDateTime(c.created_at)}</span>
                </Link>
              ))}
            </Card>
            <Card>
              <h3 className={cardTitle}>Notification center</h3>
              {(d.notifications || []).map((n) => (
                <div className={rowCls} key={n.id}>
                  <strong>{n.text}</strong>
                  <span className={rowMeta}>{formatDateTime(n.created_at)}</span>
                </div>
              ))}
            </Card>
          </>
        )}
      </Async>
    </>
  );
}
