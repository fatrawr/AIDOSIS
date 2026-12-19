import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthCard from '../../components/auth/AuthCard';
import Button from '../../components/ui/Button';
import Segmented from '../../components/ui/Segmented';
import { register } from '../../services/authService';
import { inputCls, labelCls } from '../../components/ui/styles';

export default function Register() {
  const [role, setRole] = useState('patient');
  const [form, setForm] = useState({ name: '', email: '', password: '', specialty: '' });
  const [files, setFiles] = useState([]);
  const [msg, setMsg] = useState({ text: '', error: false });
  const [busy, setBusy] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    const fd = new FormData();
    Object.entries({ ...form, role }).forEach(([k, v]) => v && fd.append(k, v));
    if (role === 'doctor') files.forEach((f) => fd.append('credentials', f));
    try {
      const r = await register(fd);
      setMsg({ text: r.message, error: false });
    } catch (err) {
      setMsg({ text: err.message, error: true });
    }
    setBusy(false);
  }

  return (
    <AuthCard title="Create your account" subtitle="Start with the details below.">
      <form onSubmit={submit}>
        <Segmented options={['patient', 'doctor']} value={role} onChange={setRole} />
        <label className={labelCls}>Full name<input className={inputCls} value={form.name} onChange={set('name')} required /></label>
        <label className={labelCls}>Email<input className={inputCls} type="email" value={form.email} onChange={set('email')} required /></label>
        {role === 'doctor' && (
          <>
            <label className={labelCls}>Specialty<input className={inputCls} value={form.specialty} onChange={set('specialty')} required /></label>
            <label className={labelCls}>
              Credentials (PDF / image)
              <input className={inputCls} type="file" multiple accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => setFiles([...e.target.files])} required />
            </label>
            <p className="-mt-2.5 mb-[18px] text-[11px] text-[#839198]">Doctor accounts need admin approval before the portal unlocks.</p>
          </>
        )}
        <label className={labelCls}>Password<input className={inputCls} type="password" value={form.password} onChange={set('password')} required minLength="6" /></label>
        <Button type="submit" disabled={busy} className="mt-[5px] w-full">{busy ? 'Creating…' : 'Create account'}</Button>
        {msg.text && <p className={`mt-3 ${msg.error ? errorText : successText}`}>{msg.text}</p>}
      </form>
      <p className="mt-[23px] text-center text-xs text-[#6e7d85]">Already registered? <Link className="font-bold text-brand-600 underline" to="/login">Log in</Link></p>
    </AuthCard>
  );
}
