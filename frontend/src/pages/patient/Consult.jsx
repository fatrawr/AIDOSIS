import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { sendConsultMessage } from '../../services/aiService';
import { severityTone } from '../../lib/format';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import PageTitle from '../../components/ui/PageTitle';
import Tag from '../../components/ui/Tag';
import Logo from '../../components/ui/Logo';
import '../../styles/components.css';
import '../../styles/consult.css';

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
      <div className="consult-grid">
        <div>
          <Card className="chat-card">
            <div className="bot-line">
              <span className="bot-avatar"><Logo size={22} /></span>
              <div className="bubble">Hi, what symptoms are you noticing?</div>
            </div>
            {messages.map((m, i) =>
              m.role === 'user' ? (
                <div className="user-bubble" key={i}>{m.content}</div>
              ) : (
                <div className="bot-line" key={i}>
                  <span className="bot-avatar"><Logo size={22} /></span>
                  <div className="bubble">{m.content}</div>
                </div>
              )
            )}
            {error && <p className="error">{error}</p>}

            {triage && (
              <div className={`result-panel ${escalate ? 'serious' : ''}`}>
                <div className="result-title">
                  <span>{escalate ? <AlertTriangle /> : <CheckCircle2 />}</span>
                  <strong>{escalate ? 'We recommend seeing a specialist' : 'This looks manageable'}</strong>
                  <Tag tone={severityTone(triage.severity)}>{triage.severity}</Tag>
                </div>
                {!escalate && (
                  <div className="source-list">
                    {(triage.sources || []).map((s) => (
                      <div key={s.url}>
                        <small>{s.name}</small>
                        <a href={s.url} target="_blank" rel="noreferrer">Read source</a>
                      </div>
                    ))}
                  </div>
                )}
                {escalate && (
                  <div className="source-list">
                    {(triage.specialists || []).map((s) => (
                      <div key={s.specialty}>
                        <small>{s.specialty}</small>
                        <Link to={`/patient/doctors?specialty=${encodeURIComponent(s.specialty)}&from=triage`}>Find a doctor</Link>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            <form className="message-form" onSubmit={send}>
              <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type your symptoms" />
              <Button type="submit" disabled={busy || !text.trim()}>{busy ? 'Checking…' : 'Send'}</Button>
            </form>
          </Card>
          <p className="disclaimer">{DISCLAIMER}</p>
        </div>
        <div className="consult-aside">
          <Card>
            <span className="eyebrow">WHAT WE UNDERSTOOD</span>
            <div className="chips">{tags.map((t) => <Tag key={t} tone="mint">{t}</Tag>)}</div>
          </Card>
          <Card>
            <span className="eyebrow">SEVERITY</span>
            <h3>{triage?.severity || '—'}</h3>
          </Card>
        </div>
      </div>
    </>
  );
}
