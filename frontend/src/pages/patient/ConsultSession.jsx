import React from 'react';
import { useParams } from 'react-router-dom';
import { Download } from 'lucide-react';
import useQuery from '../../hooks/useQuery';
import { getConsultation } from '../../services/patientService';
import Async from '../../components/ui/Async';
import Card from '../../components/ui/Card';
import PageTitle from '../../components/ui/PageTitle';
import '../../styles/components.css';
import Logo from '../../components/ui/Logo';
import '../../styles/consult.css';

export default function ConsultSession() {
  const { sessionId } = useParams();
  const q = useQuery(() => getConsultation(sessionId), [sessionId]);

  return (
    <>
      <PageTitle
        title="Consultation transcript"
        subtitle="Read-only"
        action={<a className="btn outline" href={`/api/consultations/${sessionId}/report`}><Download size={16} /> Download report</a>}
      />
      <Async q={q} isEmpty={(d) => !d.messages?.length}>
        {(d) => (
          <Card className="chat-card">
            {d.messages.map((m, i) =>
              m.role === 'user' ? (
                <div className="user-bubble" key={i}>{m.content}</div>
              ) : (
                <div className="bot-line" key={i}>
                  <span className="bot-avatar"><Logo size={22} /></span>
                  <div className="bubble">{m.content}</div>
                </div>
              )
            )}
          </Card>
        )}
      </Async>
    </>
  );
}
