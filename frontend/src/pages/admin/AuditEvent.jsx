import React from 'react';
import { useParams } from 'react-router-dom';
import useQuery from '../../hooks/useQuery';
import { getAuditEvent } from '../../services/adminService';
import { statusTone } from '../../lib/format';
import Async from '../../components/ui/Async';
import Card from '../../components/ui/Card';
import PageTitle from '../../components/ui/PageTitle';
import Tag from '../../components/ui/Tag';
import '../../styles/components.css';
import '../../styles/triage.css';

export default function AuditEvent() {
  const { eventId } = useParams();
  const q = useQuery(() => getAuditEvent(eventId), [eventId]);

  return (
    <Async q={q}>
      {(e) => (
        <>
          <PageTitle title={`Event ${e.id}`} action={<Tag tone={statusTone(e.resolution_status)}>{e.resolution_status}</Tag>} />
          <div className="triage-grid">
            <Card><span className="eyebrow">PROMPT SNAPSHOT</span><p className="whitespace-pre-wrap text-sm">{e.prompt_snapshot}</p></Card>
            <Card><span className="eyebrow">RESPONSE SNAPSHOT</span><p className="whitespace-pre-wrap text-sm">{e.response_snapshot}</p></Card>
          </div>
          <Card><span className="eyebrow">FLAG REASON</span><p>{e.flag_reason}</p></Card>
        </>
      )}
    </Async>
  );
}
