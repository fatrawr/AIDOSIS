import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import useQuery from '../../hooks/useQuery';
import { getDoctorCredentials, reviewDoctor } from '../../services/adminService';
import Async from '../../components/ui/Async';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import PageTitle from '../../components/ui/PageTitle';
import { cardTitle, errorText, labelCls, linkCls, textareaCls } from '../../components/ui/styles';
import ReportRow from '../../components/reports/ReportRow';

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
            <h3 className={cardTitle}>Uploaded documents</h3>
            {(d.documents || []).map((f) => (
              <ReportRow key={f.id} type={f.type} name={f.name} right={<a className={linkCls} href={f.url} target="_blank" rel="noreferrer">Open</a>} />
            ))}
          </Card>
          <Card>
            <h3 className={cardTitle}>Decision</h3>
            <div className="grid gap-x-[15px] md:grid-cols-2"><label className={`${labelCls} md:col-span-2`}>Note<textarea className={textareaCls} value={note} onChange={(e) => setNote(e.target.value)} /></label></div>
            {error && <p className={errorText}>{error}</p>}
            <div className="mt-[18px] flex gap-2.5">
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
