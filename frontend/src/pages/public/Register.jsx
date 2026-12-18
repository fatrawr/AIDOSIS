import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Brand from '../../components/layout/Brand';
import Button from '../../components/ui/Button';
import { register } from '../../services/authService';
import '../../styles/components.css';
import '../../styles/auth.css';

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
    <div className="register-wrap">
      <div className="register-card">
        <Brand />
        <h2>Create your account</h2>
        <p>Start with the details below.</p>
        <form onSubmit={submit}>
          <div className="segmented">
            {['patient', 'doctor'].map((r) => (
              <button key={r} type="button" className={`capitalize ${role === r ? 'selected' : ''}`} onClick={() => setRole(r)}>{r}</button>
            ))}
          </div>
          <label>Full name<input value={form.name} onChange={set('name')} required /></label>
          <label>Email<input type="email" value={form.email} onChange={set('email')} required /></label>
          {role === 'doctor' && (
            <>
              <label>Specialty<input value={form.specialty} onChange={set('specialty')} required /></label>
              <label>
                Credentials (PDF / image)
                <input type="file" multiple accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => setFiles([...e.target.files])} required />
              </label>
              <p className="field-note">Doctor accounts need admin approval before the portal unlocks.</p>
            </>
          )}
          <label>Password<input type="password" value={form.password} onChange={set('password')} required minLength="6" /></label>
          <Button type="submit" disabled={busy}>{busy ? 'Creating…' : 'Create account'}</Button>
          {msg.text && <p className={msg.error ? 'error' : 'success-msg'}>{msg.text}</p>}
        </form>
        <p className="auth-foot">Already registered? <Link to="/login">Log in</Link></p>
      </div>
    </div>
  );
}
