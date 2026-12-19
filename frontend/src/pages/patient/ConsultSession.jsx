import React from 'react';
import { useParams } from 'react-router-dom';
import { Download } from 'lucide-react';
import useQuery from '../../hooks/useQuery';
import { getConsultation } from '../../services/patientService';
import Async from '../../components/ui/Async';
import Card from '../../components/ui/Card';
import ChatMessage from '../../components/chat/ChatMessage';
import PageTitle from '../../components/ui/PageTitle';
import { buttonClass } from '../../components/ui/Button';

export default function ConsultSession() {
  const { sessionId } = useParams();
  const q = useQuery(() => getConsultation(sessionId), [sessionId]);

  return (
    <>
      <PageTitle
        title="Consultation transcript"
        subtitle="Read-only"
        action={<a className={buttonClass('outline')} href={`/api/consultations/${sessionId}/report`}><Download size={16} /> Download report</a>}
      />
      <Async q={q} isEmpty={(d) => !d.messages?.length}>
        {(d) => (
          <Card className="!p-6">
            {d.messages.map((m, i) => <ChatMessage key={i} {...m} />)}
          </Card>
        )}
      </Async>
    </>
  );
}
