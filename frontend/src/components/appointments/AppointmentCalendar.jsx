import React from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import Card from '../ui/Card';
import '../../styles/appointments.css';

const COLORS = { pending: '#e7b64e', completed: '#278c69' };

export default function AppointmentCalendar({ items }) {
  const events = items.map((a) => ({
    id: String(a.id),
    title: a.doctor_name,
    start: a.scheduled_at,
    backgroundColor: COLORS[a.status?.toLowerCase()] || '#23888a',
    borderColor: 'transparent',
  }));
  return (
    <Card className="calendar-card">
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        headerToolbar={{ left: 'prev,next today', center: 'title', right: 'dayGridMonth,timeGridWeek' }}
        events={events}
        height="auto"
      />
    </Card>
  );
}
