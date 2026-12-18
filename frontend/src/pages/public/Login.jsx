import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Brand from '../../components/layout/Brand';
import Button from '../../components/ui/Button';
import { useAuth } from '../../context/AuthContext';
import { login } from '../../services/authService';
import Logo from '../../components/ui/Logo';
import '../../styles/components.css';
import '../../styles/auth.css';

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
    <div className="auth-layout">
      <div className="auth-brand-panel">
        <Brand />
        <div>
          <h1>Care that starts<br />with listening.</h1>
          <p>Describe how you feel. Get calm, sourced guidance, and the right doctor when you need one.</p>
        </div>
        <span className="watermark"><Logo size={390} /></span>
      </div>
      <div className="auth-form-side">
        <form className="auth-form" onSubmit={submit}>
          <h2>Welcome back</h2>
          <p>Log in to continue.</p>
          <div className="segmented" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
            {['patient', 'doctor', 'admin'].map((r) => (
              <button key={r} type="button" className={`capitalize ${role === r ? 'selected' : ''}`} onClick={() => setRole(r)}>{r}</button>
            ))}
          </div>
          <label>Email<input type="email" value={form.email} onChange={set('email')} required /></label>
          <label>Password<input type="password" value={form.password} onChange={set('password')} required /></label>
          {error && <p className="error">{error}</p>}
          <Button type="submit" disabled={busy}>{busy ? 'Signing in…' : 'Log in'}</Button>
          <p className="auth-foot"><Link to="/forgot-password">Forgot password?</Link></p>
          <p className="auth-foot">New to AIDOSIS? <Link to="/register">Create an account</Link></p>
        </form>
      </div>
    </div>
  );
}
