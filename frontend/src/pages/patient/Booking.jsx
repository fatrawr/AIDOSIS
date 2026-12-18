import React, { useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import useQuery from '../../hooks/useQuery';
import { bookAppointment, getDoctor, listReports, rescheduleAppointment } from '../../services/patientService';
import { formatDateTime } from '../../lib/format';
import Async from '../../components/ui/Async';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import PageTitle from '../../components/ui/PageTitle';
import Toggle from '../../components/ui/Toggle';
import '../../styles/components.css';
import '../../styles/doctors.css';

export default function Booking() {
  const { id } = useParams();
  const [params] = useSearchParams(); // ?reschedule=<appointmentId>
  const rescheduleId = params.get('reschedule');
  const nav = useNavigate();
  const doctor = useQuery(() => getDoctor(id), [id]);
  const reports = useQuery(listReports);
  const [slotId, setSlotId] = useState('');
  const [reportIds, setReportIds] = useState([]);
  const [shareSummary, setShareSummary] = useState(true);
  const [consent, setConsent] = useState('yes');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const toggleReport = (rid) => setReportIds((ids) => (ids.includes(rid) ? ids.filter((x) => x !== rid) : [...ids, rid]));

  async function confirm() {
    setBusy(true);
    setError('');
    try {
      const appt = rescheduleId
        ? await rescheduleAppointment(rescheduleId, { slot_id: slotId })
        : await bookAppointment({ doctor_id: id, slot_id: slotId, report_ids: consent === 'yes' ? reportIds : [], share_ai_summary: shareSummary, consent: consent === 'yes' });
      nav(`/patient/appointments/${appt.id}`);
    } catch (e) {
      setError(e.message);
    }
    setBusy(false);
  }

  return (
    <>
      <PageTitle title={rescheduleId ? 'Reschedule appointment' : 'Book appointment'} />
      <Async q={doctor}>
        {(d) => (
          <Card className="booking-card">
            <h3>{d.name}</h3>
            <h4>Pick a slot</h4>
            {(d.slots || []).map((s) => (
              <label key={s.id} className={`consent-option ${slotId === s.id ? 'active' : ''}`}>
                <input type="radio" checked={slotId === s.id} onChange={() => setSlotId(s.id)} />
                <span><b>{formatDateTime(s.start)}</b></span>
              </label>
            ))}
            {!rescheduleId && (
              <>
                <h4>Give this doctor consent to view your records?</h4>
                {[['yes', 'Yes, give consent', 'Choose reports to attach below.'], ['no', 'No, not now', 'You can grant access later in Privacy & Consent.']].map(([v, t, s]) => (
                  <label key={v} className={`consent-option ${consent === v ? 'active' : ''}`}>
                    <input type="radio" checked={consent === v} onChange={() => setConsent(v)} />
                    <span><b>{t}</b><small>{s}</small></span>
                  </label>
                ))}
                {consent === 'yes' && (
                  <Async q={reports} isEmpty={(r) => !r.length} emptyText="No reports uploaded.">
                    {(list) => list.map((r) => (
                      <label key={r.id} className="check-label preference">
                        <span><input type="checkbox" checked={reportIds.includes(r.id)} onChange={() => toggleReport(r.id)} /> {r.name}</span>
                      </label>
                    ))}
                  </Async>
                )}
                <div className="preference"><span>Share AI summary with doctor</span><Toggle on={shareSummary} onChange={setShareSummary} label="Share AI summary" /></div>
              </>
            )}
            {error && <p className="error">{error}</p>}
            <div className="button-row">
              <Button variant="outline" onClick={() => nav(-1)}>Back</Button>
              <Button disabled={!slotId || busy} onClick={confirm}>Confirm</Button>
            </div>
          </Card>
        )}
      </Async>
    </>
  );
}
