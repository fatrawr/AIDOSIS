import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Brand from '../../components/layout/Brand';
import Button from '../../components/ui/Button';
import useQuery from '../../hooks/useQuery';
import { resendVerification, verifyEmail } from '../../services/authService';
import '../../styles/components.css';
import '../../styles/auth.css';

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
    <div className="register-wrap">
      <div className="register-card">
        <Brand />
        <h2>Account verification</h2>
        {q.loading && <p>Verifying…</p>}
        {!q.loading && !q.error && (
          <>
            <p className="success-msg">Your email is verified.</p>
            <p className="auth-foot"><Link to="/login">Continue to log in</Link></p>
          </>
        )}
        {q.error && (
          <form onSubmit={resend}>
            <p className="error">{q.error}</p>
            <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
            <Button type="submit">Resend link</Button>
            {msg && <p className="success-msg">{msg}</p>}
          </form>
        )}
      </div>
    </div>
  );
}
