import React from 'react';
import { useParams } from 'react-router-dom';
import useQuery from '../../hooks/useQuery';
import { getAppointment } from '../../services/patientService';
import { formatDateTime, statusTone } from '../../lib/format';
import Async from '../../components/ui/Async';
import Card from '../../components/ui/Card';
import PageTitle from '../../components/ui/PageTitle';
import Tag from '../../components/ui/Tag';
import '../../styles/components.css';
import '../../styles/reports.css';

export default function AppointmentDetail() {
  const { id } = useParams();
  const q = useQuery(() => getAppointment(id), [id]);

  return (
    <Async q={q}>
      {(a) => (
        <>
          <PageTitle title={a.doctor_name} subtitle={formatDateTime(a.scheduled_at)} action={<Tag tone={statusTone(a.status)}>{a.status}</Tag>} />
          <Card>
            <h3>Linked reports</h3>
            {(a.reports || []).map((r) => (
              <div className="report-row" key={r.id}><div className="file-icon">{r.type}</div><div className="grow"><strong>{r.name}</strong></div></div>
            ))}
          </Card>
          <Card>
            <h3>Consent summary</h3>
            <p>Records access: {a.consent?.records ? 'Granted' : 'Not granted'}</p>
            <p>AI summary: {a.consent?.ai_summary ? 'Shared' : 'Not shared'}</p>
          </Card>
        </>
      )}
    </Async>
  );
}
