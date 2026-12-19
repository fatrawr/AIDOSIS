import React, { useState } from 'react';
import { Upload } from 'lucide-react';
import useQuery from '../../hooks/useQuery';
import { linkReport, listAppointments, listReports, uploadReport } from '../../services/patientService';
import { formatDate } from '../../lib/format';
import Async from '../../components/ui/Async';
import Card from '../../components/ui/Card';
import PageTitle from '../../components/ui/PageTitle';
import ReportRow from '../../components/reports/ReportRow';
import { errorText, inputCls } from '../../components/ui/styles';
import { buttonClass } from '../../components/ui/Button';

export default function Reports() {
  const reports = useQuery(listReports);
  const appointments = useQuery(listAppointments);
  const [error, setError] = useState('');

  async function upload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    try {
      await uploadReport(file);
      reports.reload();
    } catch (err) {
      setError(err.message);
    }
  }

  async function link(reportId, appointmentId) {
    await linkReport(reportId, appointmentId || null);
    reports.reload();
  }

  return (
    <>
      <PageTitle title="Medical reports vault" subtitle="Upload lab reports and scans." />
      <div className="grid items-start gap-5 md:grid-cols-[220px_1fr] lg:grid-cols-[260px_1fr]">
        <Card className="flex min-h-[220px] flex-col items-center justify-center !border-dashed !border-[#8fc9c0] !bg-[#f2faf8] text-center md:min-h-[290px]">
          <div className="grid h-[60px] w-[60px] place-items-center rounded-2xl bg-[#e0f2ed] text-brand-600"><Upload size={28} /></div>
          <h3 className="mb-[5px] mt-3.5 text-base">Upload a report</h3>
          <p className="mb-[18px] text-[11px] text-[#84949a]">PDF, JPG or PNG</p>
          <label className={buttonClass('primary', false, 'cursor-pointer')}>
            <input className="hidden" type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={upload} />Choose file
          </label>
          {error && <p className={errorText}>{error}</p>}
        </Card>
        <Card>
          <Async q={reports} isEmpty={(d) => !d.length} emptyText="No reports uploaded.">
            {(list) => list.map((r) => (
              <ReportRow key={r.id} type={r.type} name={r.name} sub={formatDate(r.uploaded_at)} right={
                <select value={r.appointment_id || ''} onChange={(e) => link(r.id, e.target.value)} className={`${inputCls} !w-auto !p-2 !text-xs`}>
                  <option value="">Not linked</option>
                  {(appointments.data || []).map((a) => <option key={a.id} value={a.id}>{a.doctor_name} · {formatDate(a.scheduled_at)}</option>)}
                </select>
              } />
            ))}
          </Async>
        </Card>
      </div>
    </>
  );
}
