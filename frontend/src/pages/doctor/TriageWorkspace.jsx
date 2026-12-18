import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Lock } from 'lucide-react';
import useQuery from '../../hooks/useQuery';
import { getAppointment, updateAppointmentStatus } from '../../services/doctorService';
import { formatDateTime, severityTone, statusTone } from '../../lib/format';
import Async from '../../components/ui/Async';
import Avatar from '../../components/ui/Avatar';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Tabs from '../../components/ui/Tabs';
import Tag from '../../components/ui/Tag';
import '../../styles/components.css';
import '../../styles/triage.css';
import '../../styles/reports.css';

const TABS = ['AI Triage Summary', 'Patient Reports'];

function ReportsVault({ appointment }) {
  // Consent-gated vault: reports only when consent is active.
  if (!appointment.consent_active)
    return <div className="report-row restricted"><Lock /><div className="grow"><strong>Access Restricted</strong><small>The patient has not granted access.</small></div></div>;
  return (appointment.reports || []).map((r) => (
    <div className="report-row" key={r.id}>
      <div className="file-icon">{r.type}</div>
      <div className="grow"><strong>{r.name}</strong></div>
      <a className="inline-link" href={r.url} target="_blank" rel="noreferrer">View</a>
    </div>
  ));
}

export default function TriageWorkspace() {
  const { id } = useParams();
  const q = useQuery(() => getAppointment(id), [id]);
  const [tab, setTab] = useState(TABS[0]);

  async function decide(status) {
    await updateAppointmentStatus(id, status);
    q.reload();
  }

  return (
    <Async q={q}>
      {(a) => (
        <>
          <div className="patient-banner">
            <Avatar name={a.patient_name} />
            <div className="grow">
              <h3>{a.patient_name}</h3>
              <p>{[formatDateTime(a.scheduled_at), a.mode].filter(Boolean).join(' · ')} <Tag tone={statusTone(a.status)}>{a.status}</Tag></p>
            </div>
            {a.status?.toLowerCase() === 'pending' && (<><Button onClick={() => decide('accepted')}>Accept</Button><Button variant="outline" onClick={() => decide('declined')}>Decline</Button></>)}
          </div>
          <Tabs tabs={TABS} value={tab} onChange={setTab} />
          {tab === TABS[0] ? (
            <Card>
              {a.ai_summary_shared && a.ai_summary ? (
                <>
                  <span className="eyebrow">SYMPTOMS</span>
                  <div className="chips">{(a.ai_summary.symptoms || []).map((s) => <Tag key={s} tone="mint">{s}</Tag>)}</div>
                  <span className="eyebrow">BIOBERT PREDICTIONS</span>
                  {(a.ai_summary.predictions || []).map((p) => <h2 key={p.disease}>{p.disease} · {Math.round(p.confidence * 100)}%</h2>)}
                  <Tag tone={severityTone(a.ai_summary.severity)}>{a.ai_summary.severity}</Tag>
                </>
              ) : (
                <p className="muted">Summary not shared by the patient.</p>
              )}
            </Card>
          ) : (
            <Card><ReportsVault appointment={a} /></Card>
          )}
        </>
      )}
    </Async>
  );
}
