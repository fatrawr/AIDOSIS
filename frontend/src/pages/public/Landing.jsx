import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Activity, ArrowRight, CalendarCheck, HeartPulse, ShieldCheck } from 'lucide-react';
import Brand from '../../components/layout/Brand';
import Button from '../../components/ui/Button';
import Tag from '../../components/ui/Tag';
import Logo from '../../components/ui/Logo';
import '../../styles/components.css';
import '../../styles/landing.css';

const STEPS = ['Describe your symptoms', 'Get AI triage and sourced advice', 'Find the right doctor if needed'];

export default function Landing() {
  const nav = useNavigate();
  return (
    <div className="landing">
      <header className="landing-head">
        <Brand />
        <div>
          <Link to="/login">Log in</Link>
          <Button onClick={() => nav('/register')}>Create account</Button>
        </div>
      </header>
      <main className="landing-main">
        <div className="landing-copy">
          <Tag tone="mint">A calmer first step in care</Tag>
          <h1>Care that starts<br />with listening.</h1>
          <p>Describe how you feel. Get calm, sourced guidance, and the right doctor when you need one.</p>
          <div className="landing-actions">
            <Button onClick={() => nav('/register')}>Get started <ArrowRight size={16} /></Button>
            <Link to="/login">I already have an account</Link>
          </div>
          <div className="landing-points">
            <span><ShieldCheck /> Privacy-led care</span>
            <span><HeartPulse /> Patient-first experience</span>
          </div>
          <ol className="mt-8 grid gap-2 text-sm text-slate-500">
            {STEPS.map((s, i) => <li key={s}>{i + 1}. {s}</li>)}
          </ol>
        </div>
        <div className="landing-art">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-center"><span><Logo size={64} /></span><strong>AIDOSIS</strong><small>Listen · Guide · Connect</small></div>
          <div className="floating-note note-a"><Activity /> Symptom check</div>
          <div className="floating-note note-b"><CalendarCheck /> Find the right doctor</div>
        </div>
      </main>
      <footer className="landing-foot">
        AIDOSIS provides general guidance, not a medical diagnosis. In an emergency, contact local emergency services.
      </footer>
    </div>
  );
}
