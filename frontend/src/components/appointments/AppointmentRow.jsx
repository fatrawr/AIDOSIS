import React from 'react';
import Tag from '../ui/Tag';
import { statusTone } from '../../lib/format';
import '../../styles/appointments.css';

/** Generic appointment row. `title`/`meta` are strings; `actions` is a node. */
export default function AppointmentRow({ date, title, meta, status, actions }) {
  const d = date ? new Date(date) : null;
  return (
    <div className="appointment-row">
      <div className="date-tile">
        <b>{d ? d.getDate() : '—'}</b>
        <small>{d ? d.toLocaleString('en', { month: 'short' }) : ''}</small>
      </div>
      <div className="grow">
        <strong>{title}</strong>
        <p>{meta}</p>
      </div>
      {status && <Tag tone={statusTone(status)}>{status}</Tag>}
      {actions}
    </div>
  );
}
