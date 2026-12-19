import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Activity, ArrowRight, CalendarCheck, HeartPulse, ShieldCheck } from 'lucide-react';
import Brand from '../../components/layout/Brand';
import Button from '../../components/ui/Button';
import Logo from '../../components/ui/Logo';
import Tag from '../../components/ui/Tag';

const STEPS = ['Describe your symptoms', 'Get AI triage and sourced advice', 'Find the right doctor if needed'];
const note = 'absolute flex items-center gap-2.5 rounded-xl border border-[#e3eeee] bg-white px-[18px] py-3.5 text-xs font-bold shadow-[0_12px_30px_#123d4e12] [&_svg]:text-[#178589]';

export default function Landing() {
  const nav = useNavigate();
  return (
    <div className="flex min-h-screen flex-col bg-panel px-[6%] lg:px-[6.5%]">
      <header className="flex h-[88px] items-center justify-between">
        <Brand className="text-brand-800" />
        <div className="flex items-center gap-[25px] text-[13px] font-bold">
          <Link to="/login">Log in</Link>
          <Button onClick={() => nav('/register')}>Create account</Button>
        </div>
      </header>
      <main className="grid flex-1 items-center gap-[35px] py-[35px] md:grid-cols-2 md:py-[50px]">
        <div className="pb-5">
          <Tag tone="mint">A calmer first step in care</Tag>
          <h1 className="my-[22px] font-display text-[39px] font-bold leading-[1.13] text-[#173f50] md:text-[clamp(38px,4vw,54px)]">
            Care that starts<br />with listening.
          </h1>
          <p className="max-w-[440px] text-base leading-[1.7] text-[#71828b]">
            Describe how you feel. Get calm, sourced guidance, and the right doctor when you need one.
          </p>
          <div className="mt-[30px] flex items-center gap-[23px] text-xs font-bold text-brand-600">
            <Button onClick={() => nav('/register')}>Get started <ArrowRight size={16} /></Button>
            <Link to="/login">I already have an account</Link>
          </div>
          <div className="mt-7 flex flex-wrap gap-[25px] text-[11px] text-[#6c7e86] md:mt-[52px]">
            <span className="flex items-center gap-[7px]"><ShieldCheck size={17} className="text-[#168486]" /> Privacy-led care</span>
            <span className="flex items-center gap-[7px]"><HeartPulse size={17} className="text-[#168486]" /> Patient-first experience</span>
          </div>
          <ol className="mt-8 grid gap-2 text-sm text-slate-500">
            {STEPS.map((s, i) => <li key={s}>{i + 1}. {s}</li>)}
          </ol>
        </div>
        <div className="relative grid h-[320px] place-items-center max-md:order-first md:h-[480px]">
          <div className="absolute h-[270px] w-[270px] rounded-full border border-[#b6d9d4] md:h-[400px] md:w-[400px]" />
          <div className="absolute h-[210px] w-[210px] rounded-full border border-[#d0e7e3] md:h-[310px] md:w-[310px]" />
          <div className="flex h-[145px] w-[145px] flex-col items-center justify-center rounded-full bg-[#16495a] text-white shadow-[0_25px_55px_#123d4e26] md:h-[210px] md:w-[210px]">
            <span className="text-[#83d2c5]"><Logo size={64} /></span>
            <strong className="mt-1 tracking-[4px]">AIDOSIS</strong>
            <small className="mt-2 text-[#bdd8d9]">Listen · Guide · Connect</small>
          </div>
          <div className={`${note} left-0 top-[25px] md:top-[90px]`}><Activity /> Symptom check</div>
          <div className={`${note} bottom-5 right-0 md:bottom-[90px]`}><CalendarCheck /> Find the right doctor</div>
        </div>
      </main>
      <footer className="border-t border-line pb-[30px] pt-[22px] text-center text-[10px] text-[#98a5aa]">
        AIDOSIS provides general guidance, not a medical diagnosis. In an emergency, contact local emergency services.
      </footer>
    </div>
  );
}
