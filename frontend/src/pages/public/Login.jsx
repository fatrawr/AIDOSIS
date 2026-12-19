import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Brand from '../../components/layout/Brand';
import Button from '../../components/ui/Button';
import Logo from '../../components/ui/Logo';
import Segmented from '../../components/ui/Segmented';
import { useAuth } from '../../context/AuthContext';
import { login } from '../../services/authService';
import { errorText, inputCls, labelCls } from '../../components/ui/styles';

const HOME = { patient: '/patient/dashboard', doctor: '/doctor/dashboard', admin: '/admin/verification' };

export default function Login() {
  const { signIn } = useAuth();
  const nav = useNavigate();
  const [role, setRole] = useState('patient');
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      // Role comes from the account once the DB is attached; the selector is a stand-in until then.
      const session = await login({ ...form, role });
      signIn(session);
      nav(HOME[session.role]);
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  }

  return (
    <div className="grid min-h-screen bg-panel md:grid-cols-2">
      <div className="relative hidden flex-col justify-between overflow-hidden bg-brand-900 px-[9%] py-[50px] text-white md:flex">
        <Brand />
        <div>
          <h1 className="mb-6 font-display text-[clamp(38px,4vw,54px)] font-bold leading-[1.13]">Care that starts<br />with listening.</h1>
          <p className="max-w-[390px] text-[15px] leading-[1.7] text-[#c4d6da]">
            Describe how you feel. Get calm, sourced guidance, and the right doctor when you need one.
          </p>
        </div>
        <span className="absolute -bottom-[130px] -right-[70px] text-[#ffffff0d]"><Logo size={390} /></span>
      </div>
      <div className="grid place-items-center p-[25px] max-md:min-h-screen md:p-[30px]">
        <form className="w-[min(390px,100%)]" onSubmit={submit}>
          <h2 className="mb-1.5 font-display text-[31px] font-bold text-[#193f50]">Welcome back</h2>
          <p className="text-[13px] text-[#7c8b92]">Log in to continue.</p>
          <Segmented options={['patient', 'doctor', 'admin']} value={role} onChange={setRole} />
          <label className={labelCls}>Email<input className={inputCls} type="email" value={form.email} onChange={set('email')} required /></label>
          <label className={labelCls}>Password<input className={inputCls} type="password" value={form.password} onChange={set('password')} required /></label>
          {error && <p className={`${errorText} mb-3`}>{error}</p>}
          <Button type="submit" disabled={busy} className="mt-[5px] w-full">{busy ? 'Signing in…' : 'Log in'}</Button>
          <p className="mt-[23px] text-center text-xs text-[#6e7d85]"><Link className="font-bold text-brand-600 underline" to="/forgot-password">Forgot password?</Link></p>
          <p className="mt-3 text-center text-xs text-[#6e7d85]">New to AIDOSIS? <Link className="font-bold text-brand-600 underline" to="/register">Create an account</Link></p>
        </form>
      </div>
    </div>
  );
}
