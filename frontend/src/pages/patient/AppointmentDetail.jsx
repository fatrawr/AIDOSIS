import React from 'react';
import { useParams } from 'react-router-dom';
import useQuery from '../../hooks/useQuery';
import { getAppointment } from '../../services/patientService';
import { formatDateTime, statusTone } from '../../lib/format';
import Async from '../../components/ui/Async';
import Card from '../../components/ui/Card';
import PageTitle from '../../components/ui/PageTitle';
import Tag from '../../components/ui/Tag';
import ReportRow from '../../components/reports/ReportRow';
import { cardTitle } from '../../components/ui/styles';

export default function AppointmentDetail() {
  const { id } = useParams();
  const q = useQuery(() => getAppointment(id), [id]);

  return (
    <Async q={q}>
      {(a) => (
        <>
          <PageTitle title={a.doctor_name} subtitle={formatDateTime(a.scheduled_at)} action={<Tag tone={statusTone(a.status)}>{a.status}</Tag>} />
          <Card>
            <h3 className={cardTitle}>Linked reports</h3>
            {(a.reports || []).map((r) => <ReportRow key={r.id} type={r.type} name={r.name} />)}
          </Card>
          <Card>
            <h3 className={cardTitle}>Consent summary</h3>
            <p>Records access: {a.consent?.records ? 'Granted' : 'Not granted'}</p>
            <p>AI summary: {a.consent?.ai_summary ? 'Shared' : 'Not shared'}</p>
          </Card>
        </>
      )}
    </Async>
  );
}
