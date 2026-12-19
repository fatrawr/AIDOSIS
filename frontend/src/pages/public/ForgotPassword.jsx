import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthCard from '../../components/auth/AuthCard';
import Button from '../../components/ui/Button';
import { forgotPassword } from '../../services/authService';
import { inputCls, labelCls } from '../../components/ui/styles';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState({ text: '', error: false });

  async function submit(e) {
    e.preventDefault();
    try {
      setMsg({ text: (await forgotPassword(email)).message, error: false });
    } catch (err) {
      setMsg({ text: err.message, error: true });
    }
  }

  return (
    <AuthCard title="Reset your password" subtitle="Enter your email and we will send a reset link.">
      <form onSubmit={submit}>
        <label className={labelCls}>Email<input className={inputCls} type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
        <Button type="submit" className="w-full">Send reset link</Button>
        {msg.text && <p className={`mt-3 ${msg.error ? errorText : successText}`}>{msg.text}</p>}
      </form>
      <p className="mt-[23px] text-center text-xs"><Link className="font-bold text-brand-600 underline" to="/login">Back to log in</Link></p>
    </AuthCard>
  );
}
