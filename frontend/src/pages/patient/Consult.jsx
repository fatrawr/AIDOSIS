import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { sendConsultMessage } from '../../services/aiService';
import { severityTone } from '../../lib/format';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import ChatMessage from '../../components/chat/ChatMessage';
import PageTitle from '../../components/ui/PageTitle';
import Tag from '../../components/ui/Tag';
import { chips, disclaimer, errorText, eyebrow, linkCls } from '../../components/ui/styles';

const DISCLAIMER = 'AIDOSIS gives general guidance, not a medical diagnosis. In an emergency, contact local emergency services.';

export default function Consult() {
  const [sessionId, setSessionId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [tags, setTags] = useState([]);
  const [triage, setTriage] = useState(null); // latest AI result: severity, sources, specialists
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function send(e) {
    e.preventDefault();
    const message = text.trim();
    if (!message) return;
    setMessages((m) => [...m, { role: 'user', content: message }]);
    setText('');
    setBusy(true);
    setError('');
    try {
      const r = await sendConsultMessage({ sessionId, message });
      setSessionId(r.session_id);
      setTags(r.symptom_tags || []);
      setTriage(r);
      setMessages((m) => [...m, { role: 'assistant', content: r.reply }]);
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  }

  const escalate = triage && (triage.severity?.toLowerCase() === 'serious' || triage.low_confidence);

  return (
    <>
      <PageTitle title="AI Consultation" subtitle="Describe how you feel. Take your time." />
      <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_270px]">
        <div>
          <Card className="!p-6">
            <ChatMessage role="assistant" content="Hi, what symptoms are you noticing?" />
            {messages.map((m, i) => <ChatMessage key={i} {...m} />)}
            {error && <p className={errorText}>{error}</p>}

            {triage && (
              <div className={`mt-5 overflow-hidden rounded-xl border bg-white ${escalate ? 'border-[#f1d4d4]' : 'border-[#d8eee5]'}`}>
                <div className={`flex items-center gap-3 p-[15px] ${escalate ? 'bg-[#ffe5e5] text-[#a74646]' : 'bg-[#e0f8e9] text-[#285d4a]'}`}>
                  <span className="grid h-[34px] w-[34px] place-items-center rounded-[9px] bg-white">{escalate ? <AlertTriangle /> : <CheckCircle2 />}</span>
                  <strong className="flex-1 text-[13px]">{escalate ? 'We recommend seeing a specialist' : 'This looks manageable'}</strong>
                  <Tag tone={severityTone(triage.severity)}>{triage.severity}</Tag>
                </div>
                {!escalate && (
                  <div className="grid gap-2 px-[17px] pb-[17px] pt-4 md:grid-cols-3">
                    {(triage.sources || []).map((s) => (
                      <div key={s.url} className="grid gap-[5px] rounded-lg border border-[#e8eeee] p-2.5">
                        <small className="text-[11px] font-bold text-[#647982]">{s.name}</small>
                        <a className={linkCls} href={s.url} target="_blank" rel="noreferrer">Read source</a>
                      </div>
                    ))}
                  </div>
                )}
                {escalate && (
                  <div className="grid gap-2 px-[17px] pb-[17px] pt-4 md:grid-cols-3">
                    {(triage.specialists || []).map((s) => (
                      <div key={s.specialty} className="grid gap-[5px] rounded-lg border border-[#e8eeee] p-2.5">
                        <small className="text-[11px] font-bold text-[#647982]">{s.specialty}</small>
                        <Link className={linkCls} to={`/patient/doctors?specialty=${encodeURIComponent(s.specialty)}&from=triage`}>Find a doctor</Link>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            <form className="mt-5 flex gap-2 rounded-[10px] border border-[#e5ecec] p-[7px]" onSubmit={send}>
              <input className="min-w-0 flex-1 p-2 text-[13px] outline-none" value={text} onChange={(e) => setText(e.target.value)} placeholder="Type your symptoms" />
              <Button type="submit" disabled={busy || !text.trim()}>{busy ? 'Checking…' : 'Send'}</Button>
            </form>
          </Card>
          <p className={disclaimer}>{DISCLAIMER}</p>
        </div>
        <div className="grid grid-cols-2 gap-2.5 md:block">
          <Card>
            <span className={eyebrow}>WHAT WE UNDERSTOOD</span>
            <div className={chips}>{tags.map((t) => <Tag key={t} tone="mint">{t}</Tag>)}</div>
          </Card>
          <Card>
            <span className={eyebrow}>SEVERITY</span>
            <h3 className="mt-2 text-base">{triage?.severity || '—'}</h3>
          </Card>
        </div>
      </div>
    </>
  );
}
