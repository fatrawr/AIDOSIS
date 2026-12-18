import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Brand from '../../components/layout/Brand';
import Button from '../../components/ui/Button';
import { forgotPassword } from '../../services/authService';
import '../../styles/components.css';
import '../../styles/auth.css';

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
    <div className="register-wrap">
      <div className="register-card">
        <Brand />
        <h2>Reset your password</h2>
        <p>Enter your email and we will send a reset link.</p>
        <form onSubmit={submit}>
          <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
          <Button type="submit">Send reset link</Button>
          {msg.text && <p className={msg.error ? 'error' : 'success-msg'}>{msg.text}</p>}
        </form>
        <p className="auth-foot"><Link to="/login">Back to log in</Link></p>
      </div>
    </div>
  );
}
