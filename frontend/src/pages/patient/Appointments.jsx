import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import useQuery from '../../hooks/useQuery';
import { cancelAppointment, listAppointments } from '../../services/patientService';
import { formatDateTime } from '../../lib/format';
import AppointmentCalendar from '../../components/appointments/AppointmentCalendar';
import AppointmentRow from '../../components/appointments/AppointmentRow';
import Async from '../../components/ui/Async';
import Button, { buttonClass } from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import PageTitle from '../../components/ui/PageTitle';
import Tabs from '../../components/ui/Tabs';

const TABS = ['Upcoming', 'Past', 'Calendar'];

export default function Appointments() {
  const q = useQuery(listAppointments);
  const [tab, setTab] = useState('Upcoming');

  async function cancel(id) {
    await cancelAppointment(id);
    q.reload();
  }

  return (
    <>
      <PageTitle title="Appointments" subtitle="Keep track of your visits." action={<Link className={buttonClass()} to="/patient/doctors"><Plus size={16} /> Book appointment</Link>} />
      <Tabs tabs={TABS} value={tab} onChange={setTab} />
      <Async q={q} isEmpty={(d) => !d.length} emptyText="No appointments yet.">
        {(items) => {
          if (tab === 'Calendar') return <AppointmentCalendar items={items} />;
          const now = Date.now();
          const list = items.filter((a) => (new Date(a.scheduled_at) >= now) === (tab === 'Upcoming'));
          return (
            <Card>
              {list.map((a) => (
                <AppointmentRow
                  key={a.id}
                  date={a.scheduled_at}
                  title={a.doctor_name}
                  meta={[a.specialty, formatDateTime(a.scheduled_at)].filter(Boolean).join(' · ')}
                  status={a.status}
                  actions={
                    <div className="flex gap-2">
                      <Link className={buttonClass('outline', true)} to={`/patient/appointments/${a.id}`}>Details</Link>
                      {tab === 'Upcoming' && (
                        <>
                          <Link className={buttonClass('outline', true)} to={`/patient/doctors/${a.doctor_id}/book?reschedule=${a.id}`}>Reschedule</Link>
                          <Button variant="danger" onClick={() => cancel(a.id)}>Cancel</Button>
                        </>
                      )}
                    </div>
                  }
                />
              ))}
            </Card>
          );
        }}
      </Async>
    </>
  );
}
