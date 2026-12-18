import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import useQuery from '../../hooks/useQuery';
import { getDoctorCredentials, reviewDoctor } from '../../services/adminService';
import Async from '../../components/ui/Async';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import PageTitle from '../../components/ui/PageTitle';
import '../../styles/components.css';
import '../../styles/reports.css';

export default function CredentialReview() {
  const { doctorId } = useParams();
  const nav = useNavigate();
  const q = useQuery(() => getDoctorCredentials(doctorId), [doctorId]);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  async function decide(decision) {
    try {
      await reviewDoctor(doctorId, { decision, note });
      nav('/admin/verification');
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <Async q={q}>
      {(d) => (
        <>
          <PageTitle title={d.doctor.name} subtitle={[d.doctor.specialty, d.doctor.clinic].filter(Boolean).join(' · ')} />
          <Card>
            <h3>Uploaded documents</h3>
            {(d.documents || []).map((f) => (
              <div className="report-row" key={f.id}><div className="file-icon">{f.type}</div><div className="grow"><strong>{f.name}</strong></div><a className="inline-link" href={f.url} target="_blank" rel="noreferrer">Open</a></div>
            ))}
          </Card>
          <Card>
            <h3>Decision</h3>
            <div className="form-grid"><label className="full">Note<textarea value={note} onChange={(e) => setNote(e.target.value)} /></label></div>
            {error && <p className="error">{error}</p>}
            <div className="button-row" style={{ justifyContent: 'flex-start' }}>
              <Button onClick={() => decide('approve')}>Approve</Button>
              <Button variant="outline" onClick={() => decide('request_info')}>Request info</Button>
              <Button variant="danger" onClick={() => decide('reject')}>Reject</Button>
            </div>
          </Card>
        </>
      )}
    </Async>
  );
}
