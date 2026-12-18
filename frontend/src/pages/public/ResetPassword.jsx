import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Brand from '../../components/layout/Brand';
import Button from '../../components/ui/Button';
import { resetPassword } from '../../services/authService';
import '../../styles/components.css';
import '../../styles/auth.css';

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
    <div className="register-wrap">
      <div className="register-card">
        <Brand />
        <h2>Choose a new password</h2>
        <form onSubmit={submit}>
          <label>New password<input type="password" minLength="6" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
          <label>Confirm password<input type="password" minLength="6" value={confirm} onChange={(e) => setConfirm(e.target.value)} required /></label>
          <Button type="submit" disabled={done}>Update password</Button>
          {msg.text && <p className={msg.error ? 'error' : 'success-msg'}>{msg.text}</p>}
        </form>
        {done && <p className="auth-foot"><Link to="/login">Continue to log in</Link></p>}
      </div>
    </div>
  );
}
