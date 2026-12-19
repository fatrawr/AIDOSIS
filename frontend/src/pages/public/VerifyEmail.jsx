import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import AuthCard from '../../components/auth/AuthCard';
import Button from '../../components/ui/Button';
import useQuery from '../../hooks/useQuery';
import { resendVerification, verifyEmail } from '../../services/authService';
import { errorText, inputCls, labelCls, successText } from '../../components/ui/styles';

export default function VerifyEmail() {
  const { token } = useParams();
  const q = useQuery(() => verifyEmail(token), [token]);
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');

  async function resend(e) {
    e.preventDefault();
    try {
      setMsg((await resendVerification(email)).message);
    } catch (err) {
      setMsg(err.message);
    }
  }

  return (
    <AuthCard title="Account verification">
      {q.loading && <p>Verifying…</p>}
      {!q.loading && !q.error && (
        <>
          <p className={successText}>Your email is verified.</p>
          <p className="mt-[23px] text-center text-xs"><Link className="font-bold text-brand-600 underline" to="/login">Continue to log in</Link></p>
        </>
      )}
      {q.error && (
        <form onSubmit={resend}>
          <p className={`${errorText} mb-4`}>{q.error}</p>
          <label className={labelCls}>Email<input className={inputCls} type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
          <Button type="submit" className="w-full">Resend link</Button>
          {msg && <p className={`mt-3 ${successText}`}>{msg}</p>}
        </form>
      )}
    </AuthCard>
  );
}
