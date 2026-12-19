import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Activity, AlertTriangle, CheckCircle2 } from 'lucide-react';
import useQuery from '../../hooks/useQuery';
import { getAudit } from '../../services/adminService';
import { formatDateTime, statusTone } from '../../lib/format';
import Async from '../../components/ui/Async';
import Card from '../../components/ui/Card';
import PageTitle from '../../components/ui/PageTitle';
import Stat from '../../components/ui/Stat';
import Tag from '../../components/ui/Tag';
import { cardTitle, inputCls, prefRow, statsGrid } from '../../components/ui/styles';

const HEALTH = [['api', 'API'], ['ai_service', 'AI service'], ['redis_celery', 'Redis / Celery'], ['database', 'Database']];

export default function Audit() {
  const [status, setStatus] = useState('');
  const q = useQuery(() => getAudit({ status }), [status]);

  return (
    <>
      <PageTitle title="System & AI Audit Monitor" subtitle="Supervisor flags, low-confidence escalations and service health." />
      <Async q={q}>
        {(d) => (
          <>
            <div className={statsGrid}>
              <Stat label="OPEN FLAGS" icon={AlertTriangle} tone="yellow" value={d.counts?.open ?? 0} />
              <Stat label="RESOLVED" icon={CheckCircle2} tone="green" value={d.counts?.resolved ?? 0} />
              <Stat label="SERVICES" icon={Activity} value={HEALTH.filter(([k]) => d.health?.[k] === 'ok').length + ' / ' + HEALTH.length} sub="Healthy" />
            </div>
            <Card>
              <h3 className={cardTitle}>Service health</h3>
              {HEALTH.map(([k, label]) => <div className={prefRow} key={k}><span>{label}</span><Tag tone={d.health?.[k] === 'ok' ? 'green' : 'red'}>{d.health?.[k] || 'unknown'}</Tag></div>)}
            </Card>
            <Card>
              <div className="mb-2.5 flex items-center justify-between [&_h3]:mb-0">
                <h3 className={cardTitle}>Audit events</h3>
                <select value={status} onChange={(e) => setStatus(e.target.value)} className={`${inputCls} !w-auto !p-2 !text-xs`}>
                  <option value="">All</option><option value="open">Open</option><option value="needs_review">Needs review</option><option value="resolved">Resolved</option>
                </select>
              </div>
              {(d.events || []).map((e) => (
                <Link className="block border-t border-[#edf1f2] py-[15px]" key={e.id} to={`/admin/audit/${e.id}`}>
                  <div className="flex items-center gap-4">
                    <span className="text-[10px] font-bold text-brand-600">{e.id}</span>
                    <strong className="flex-1 text-xs">{e.event}</strong>
                    <Tag tone={statusTone(e.status)}>{e.status}</Tag>
                    <small className="text-[10px] text-[#89969c]">{formatDateTime(e.created_at)}</small>
                  </div>
                </Link>
              ))}
            </Card>
          </>
        )}
      </Async>
    </>
  );
}
