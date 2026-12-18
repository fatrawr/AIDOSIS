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
import Logo from '../../components/ui/Logo';
import Tag from '../../components/ui/Tag';
import '../../styles/dashboard.css';

export default function PatientDashboard() {
  const { session } = useAuth();
  const q = useQuery(getOverview);

  return (
    <>
      <PageTitle title={`Hello, ${firstName(session.name)}`} subtitle="Here is your health at a glance." />
      <div className="hero-cta">
        <div>
          <h2>How are you feeling today?</h2>
          <p>Tell AIDOSIS your symptoms in your own words.</p>
          <Link to="/patient/consult" className="btn light">Start symptom check</Link>
        </div>
        <span><Logo size={180} /></span>
      </div>
      <Async q={q}>
        {(d) => (
          <>
            <div className="stats-grid">
              <Stat label="UPCOMING" icon={CalendarDays} tone="mint" value={d.upcoming_appointments?.[0]?.doctor_name || 'None scheduled'} sub={formatDateTime(d.upcoming_appointments?.[0]?.scheduled_at)} />
              <Stat label="LATEST SUMMARY" icon={CheckCircle2} tone="green" value={d.recent_consultations?.[0]?.title || 'No consultations yet'} sub={d.recent_consultations?.[0]?.summary} />
              <Stat label="NOTIFICATIONS" icon={Bell} tone="blue" value={d.notifications?.length ?? 0} sub="Unread" />
            </div>
            <Card>
              <div className="card-head">
                <h3>Upcoming appointments</h3>
                <Link to="/patient/appointments">View all <ChevronRight size={15} /></Link>
              </div>
              {(d.upcoming_appointments || []).map((a) => (
                <div className="recent-row" key={a.id}>
                  <strong>{a.doctor_name}</strong>
                  <span>{formatDateTime(a.scheduled_at)}</span>
                </div>
              ))}
            </Card>
            <Card>
              <div className="card-head">
                <h3>Recent consultation summaries</h3>
                <Link to="/patient/history">History <ChevronRight size={15} /></Link>
              </div>
              {(d.recent_consultations || []).map((c) => (
                <Link className="recent-row" key={c.id} to={`/patient/history/${c.id}`}>
                  <Tag tone={severityTone(c.severity)}>{c.severity}</Tag>
                  <strong>{c.title}</strong>
                  <span>{formatDateTime(c.created_at)}</span>
                </Link>
              ))}
            </Card>
            <Card>
              <h3>Notification center</h3>
              {(d.notifications || []).map((n) => (
                <div className="recent-row" key={n.id}>
                  <strong>{n.text}</strong>
                  <span>{formatDateTime(n.created_at)}</span>
                </div>
              ))}
            </Card>
          </>
        )}
      </Async>
    </>
  );
}
