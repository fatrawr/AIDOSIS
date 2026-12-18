import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import useQuery from '../../hooks/useQuery';
import { listAppointments, updateAppointmentStatus } from '../../services/doctorService';
import { formatDateTime } from '../../lib/format';
import AppointmentRow from '../../components/appointments/AppointmentRow';
import Async from '../../components/ui/Async';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import PageTitle from '../../components/ui/PageTitle';
import Tabs from '../../components/ui/Tabs';
import '../../styles/components.css';

const TABS = ['Pending', 'Upcoming', 'Completed'];

export default function DoctorAppointments() {
  const [tab, setTab] = useState('Pending');
  const q = useQuery(() => listAppointments(tab.toLowerCase()), [tab]);

  async function decide(id, status) {
    await updateAppointmentStatus(id, status);
    q.reload();
  }

  return (
    <>
      <PageTitle title="Appointments" subtitle="Review requests and manage patient visits." />
      <Tabs tabs={TABS} value={tab} onChange={setTab} />
      <Async q={q} isEmpty={(d) => !d.length} emptyText="No appointments in this tab.">
        {(items) => (
          <Card>
            {items.map((a) => (
              <AppointmentRow key={a.id} date={a.scheduled_at} title={a.patient_name} meta={[formatDateTime(a.scheduled_at), a.mode].filter(Boolean).join(' · ')} status={a.status}
                actions={
                  <div className="flex gap-2">
                    {tab === 'Pending' && (<><Button onClick={() => decide(a.id, 'accepted')}>Accept</Button><Button variant="outline" onClick={() => decide(a.id, 'declined')}>Decline</Button></>)}
                    <Link className="btn outline small" to={`/doctor/appointments/${a.id}`}>Triage workspace</Link>
                  </div>
                } />
            ))}
          </Card>
        )}
      </Async>
    </>
  );
}
