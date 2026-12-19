import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import AuthCard from '../../components/auth/AuthCard';
import Button from '../../components/ui/Button';
import { resetPassword } from '../../services/authService';
import { inputCls, labelCls } from '../../components/ui/styles';

export default function ResetPassword() {
  const { token } = useParams();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [msg, setMsg] = useState({ text: '', error: false });
  const [done, setDone] = useState(false);

  async function submit(e) {
    e.preventDefault();
    if (password !== confirm) return setMsg({ text: 'Passwords do not match.', error: true });
    try {
      await resetPassword(token, password);
      setDone(true);
      setMsg({ text: 'Password updated.', error: false });
    } catch (err) {
      setMsg({ text: err.message, error: true });
    }
  }

  return (
    <AuthCard title="Choose a new password">
      <form onSubmit={submit}>
        <label className={labelCls}>New password<input className={inputCls} type="password" minLength="6" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
        <label className={labelCls}>Confirm password<input className={inputCls} type="password" minLength="6" value={confirm} onChange={(e) => setConfirm(e.target.value)} required /></label>
        <Button type="submit" disabled={done} className="w-full">Update password</Button>
        {msg.text && <p className={`mt-3 ${msg.error ? errorText : successText}`}>{msg.text}</p>}
      </form>
      {done && <p className="mt-[23px] text-center text-xs"><Link className="font-bold text-brand-600 underline" to="/login">Continue to log in</Link></p>}
    </AuthCard>
  );
}
