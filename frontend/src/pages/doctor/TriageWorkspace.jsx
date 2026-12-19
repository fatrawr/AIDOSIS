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
import ReportRow from '../../components/reports/ReportRow';
import { chips, eyebrow, linkCls, muted } from '../../components/ui/styles';

const TABS = ['AI Triage Summary', 'Patient Reports'];

function ReportsVault({ appointment }) {
  // Consent-gated vault: reports only when consent is active.
  if (!appointment.consent_active)
    return (
      <div className="flex items-center gap-3.5 rounded-[9px] border border-dashed border-field p-[15px] text-[#85949a]">
        <Lock size={25} />
        <div className="min-w-0 flex-1"><strong className="block text-xs">Access Restricted</strong><small className="mt-[5px] block text-[10px]">The patient has not granted access.</small></div>
      </div>
    );
  return (appointment.reports || []).map((r) => (
    <ReportRow key={r.id} type={r.type} name={r.name} right={<a className={linkCls} href={r.url} target="_blank" rel="noreferrer">View</a>} />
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
          <div className="mb-[22px] flex flex-wrap items-center gap-3.5 rounded-[13px] border border-[#e8eeee] bg-white px-5 py-[18px] shadow-[0_1px_3px_rgba(20,60,75,0.06)]">
            <Avatar name={a.patient_name} />
            <div className="min-w-0 flex-1">
              <h3 className="mb-[5px] text-[15px]">{a.patient_name}</h3>
              <p className="text-[11px] text-[#819097]">{[formatDateTime(a.scheduled_at), a.mode].filter(Boolean).join(' · ')} <Tag tone={statusTone(a.status)}>{a.status}</Tag></p>
            </div>
            {a.status?.toLowerCase() === 'pending' && (<><Button onClick={() => decide('accepted')}>Accept</Button><Button variant="outline" onClick={() => decide('declined')}>Decline</Button></>)}
          </div>
          <Tabs tabs={TABS} value={tab} onChange={setTab} />
          {tab === TABS[0] ? (
            <Card>
              {a.ai_summary_shared && a.ai_summary ? (
                <>
                  <span className={eyebrow}>SYMPTOMS</span>
                  <div className={chips}>{(a.ai_summary.symptoms || []).map((s) => <Tag key={s} tone="mint">{s}</Tag>)}</div>
                  <span className={eyebrow}>BIOBERT PREDICTIONS</span>
                  {(a.ai_summary.predictions || []).map((p) => <h2 key={p.disease} className="my-3 font-display text-[22px] font-bold">{p.disease} · {Math.round(p.confidence * 100)}%</h2>)}
                  <Tag tone={severityTone(a.ai_summary.severity)}>{a.ai_summary.severity}</Tag>
                </>
              ) : (
                <p className={muted}>Summary not shared by the patient.</p>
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
