import React from 'react';
import { Link } from 'react-router-dom';
import { Bell, CalendarDays, ChevronRight, Clock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import useQuery from '../../hooks/useQuery';
import { getDashboard, updateAppointmentStatus } from '../../services/doctorService';
import { firstName, formatDateTime } from '../../lib/format';
import AppointmentRow from '../../components/appointments/AppointmentRow';
import Async from '../../components/ui/Async';
import Button, { buttonClass } from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import PageTitle from '../../components/ui/PageTitle';
import Stat from '../../components/ui/Stat';
import { cardTitle, linkCls, rowCls, rowMeta, statsGrid } from '../../components/ui/styles';

export default function DoctorDashboard() {
  const { session } = useAuth();
  const q = useQuery(getDashboard);

  async function decide(id, status) {
    await updateAppointmentStatus(id, status);
    q.reload();
  }

  return (
    <>
      <PageTitle title={`Hello, Dr. ${firstName(session.name)}`} subtitle="Here is your practice at a glance." />
      <Async q={q}>
        {(d) => (
          <>
            <div className={statsGrid}>
              <Stat label="TODAY'S APPOINTMENTS" icon={CalendarDays} value={d.todays_schedule?.length ?? 0} />
              <Stat label="PENDING REQUESTS" icon={Clock} tone="yellow" value={d.pending_requests?.length ?? 0} sub="Review and respond" />
              <Stat label="NOTIFICATIONS" icon={Bell} tone="blue" value={d.notifications?.length ?? 0} />
            </div>
            <Card>
              <div className="mb-2.5 flex items-center justify-between [&_h3]:mb-0"><h3 className={cardTitle}>Today's schedule</h3><Link to="/doctor/appointments" className={linkCls}>View all <ChevronRight size={15} /></Link></div>
              {(d.todays_schedule || []).map((a) => (
                <AppointmentRow key={a.id} date={a.scheduled_at} title={a.patient_name} meta={formatDateTime(a.scheduled_at)} status={a.status}
                  actions={<Link className={buttonClass('outline', true)} to={`/doctor/appointments/${a.id}`}>Open</Link>} />
              ))}
            </Card>
            <Card>
              <h3 className={cardTitle}>Pending requests</h3>
              {(d.pending_requests || []).map((a) => (
                <AppointmentRow key={a.id} date={a.scheduled_at} title={a.patient_name} meta={formatDateTime(a.scheduled_at)}
                  actions={<div className="flex gap-2"><Button onClick={() => decide(a.id, 'accepted')}>Accept</Button><Button variant="outline" onClick={() => decide(a.id, 'declined')}>Decline</Button></div>} />
              ))}
            </Card>
            <Card>
              <h3 className={cardTitle}>Notifications</h3>
              {(d.notifications || []).map((n) => <div className={rowCls} key={n.id}><strong>{n.text}</strong><span className={rowMeta}>{formatDateTime(n.created_at)}</span></div>)}
            </Card>
          </>
        )}
      </Async>
    </>
  );
}
