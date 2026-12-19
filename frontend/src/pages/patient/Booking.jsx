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
import ConsentOption from '../../components/ui/ConsentOption';
import { buttonRow, checkLabel, errorText, prefRow } from '../../components/ui/styles';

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
          <Card>
            <h3 className="mb-[18px] text-sm">{d.name}</h3>
            <h4 className="mb-3 text-xs font-bold">Pick a slot</h4>
            {(d.slots || []).map((s) => (
              <ConsentOption key={s.id} active={slotId === s.id} onSelect={() => setSlotId(s.id)} title={formatDateTime(s.start)} />
            ))}
            {!rescheduleId && (
              <>
                <h4 className="mb-3 mt-[22px] text-xs font-bold">Give this doctor consent to view your records?</h4>
                {[['yes', 'Yes, give consent', 'Choose reports to attach below.'], ['no', 'No, not now', 'You can grant access later in Privacy & Consent.']].map(([v, t, s]) => (
                  <ConsentOption key={v} active={consent === v} onSelect={() => setConsent(v)} title={t} text={s} />
                ))}
                {consent === 'yes' && (
                  <Async q={reports} isEmpty={(r) => !r.length} emptyText="No reports uploaded.">
                    {(list) => list.map((r) => (
                      <label key={r.id} className={`${checkLabel} ${prefRow}`}>
                        <span><input type="checkbox" checked={reportIds.includes(r.id)} onChange={() => toggleReport(r.id)} /> {r.name}</span>
                      </label>
                    ))}
                  </Async>
                )}
                <div className={prefRow}><span>Share AI summary with doctor</span><Toggle on={shareSummary} onChange={setShareSummary} label="Share AI summary" /></div>
              </>
            )}
            {error && <p className={errorText}>{error}</p>}
            <div className={buttonRow}>
              <Button variant="outline" onClick={() => nav(-1)}>Back</Button>
              <Button disabled={!slotId || busy} onClick={confirm}>Confirm</Button>
            </div>
          </Card>
        )}
      </Async>
    </>
  );
}
