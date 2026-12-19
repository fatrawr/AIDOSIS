import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Clock, ShieldAlert } from 'lucide-react';
import useQuery from '../../hooks/useQuery';
import { getVerificationStatus, resubmitCredentials } from '../../services/doctorService';
import Async from '../../components/ui/Async';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import EmptyState from '../../components/ui/EmptyState';
import { errorText } from '../../components/ui/styles';

/** Pending Verification Gate: shown instead of the portal until admin approves. */
export default function DoctorGate() {
  const q = useQuery(getVerificationStatus);
  const [files, setFiles] = useState([]);
  const [msg, setMsg] = useState('');

  async function resubmit(e) {
    e.preventDefault();
    const fd = new FormData();
    files.forEach((f) => fd.append('credentials', f));
    try {
      await resubmitCredentials(fd);
      q.reload();
    } catch (err) {
      setMsg(err.message);
    }
  }

  return (
    <Async q={q}>
      {(v) =>
        v.status === 'approved' ? (
          <Outlet />
        ) : v.status === 'rejected' ? (
          <Card>
            <EmptyState icon={ShieldAlert} title="Verification rejected" text={v.reason} />
            <form onSubmit={resubmit} className="grid gap-3 justify-items-center">
              <input type="file" multiple accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => setFiles([...e.target.files])} required />
              <Button type="submit">Resubmit credentials</Button>
              {msg && <p className={errorText}>{msg}</p>}
            </form>
          </Card>
        ) : (
          <Card><EmptyState icon={Clock} title="Pending verification" text="An admin is reviewing your credentials. You will be notified once approved." /></Card>
        )
      }
    </Async>
  );
}
