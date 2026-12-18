import React, { useState } from 'react';
import { Upload } from 'lucide-react';
import useQuery from '../../hooks/useQuery';
import { linkReport, listAppointments, listReports, uploadReport } from '../../services/patientService';
import { formatDate } from '../../lib/format';
import Async from '../../components/ui/Async';
import Card from '../../components/ui/Card';
import PageTitle from '../../components/ui/PageTitle';
import '../../styles/components.css';
import '../../styles/reports.css';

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
      <div className="reports-grid">
        <Card className="upload-card">
          <div className="upload-symbol"><Upload size={28} /></div>
          <h3>Upload a report</h3>
          <p>PDF, JPG or PNG</p>
          <label className="btn"><input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={upload} />Choose file</label>
          {error && <p className="error">{error}</p>}
        </Card>
        <Card className="report-list">
          <Async q={reports} isEmpty={(d) => !d.length} emptyText="No reports uploaded.">
            {(list) => list.map((r) => (
              <div className="report-row" key={r.id}>
                <div className="file-icon">{r.type}</div>
                <div className="grow"><strong>{r.name}</strong><small>{formatDate(r.uploaded_at)}</small></div>
                <select value={r.appointment_id || ''} onChange={(e) => link(r.id, e.target.value)} className="rounded-lg border border-[#dfe8e9] p-2 text-xs">
                  <option value="">Not linked</option>
                  {(appointments.data || []).map((a) => <option key={a.id} value={a.id}>{a.doctor_name} · {formatDate(a.scheduled_at)}</option>)}
                </select>
              </div>
            ))}
          </Async>
        </Card>
      </div>
    </>
  );
}
