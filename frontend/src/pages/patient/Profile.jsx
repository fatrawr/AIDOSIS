import React, { useEffect, useState } from 'react';
import useQuery from '../../hooks/useQuery';
import { getProfile, updateProfile } from '../../services/patientService';
import Async from '../../components/ui/Async';
import Avatar from '../../components/ui/Avatar';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import PageTitle from '../../components/ui/PageTitle';
import Tag from '../../components/ui/Tag';
import Toggle from '../../components/ui/Toggle';
import { cardTitle, inputCls, labelCls, muted, prefRow, profileGrid, textareaCls } from '../../components/ui/styles';

const PREFS = [['appointment_reminders', 'Appointment reminders'], ['consultation_summaries', 'Consultation summaries'], ['security_updates', 'Account and security updates']];
const FIELDS = [['name', 'Full name', 'text'], ['email', 'Email', 'email'], ['date_of_birth', 'Date of birth', 'date'], ['phone', 'Phone', 'tel']];

export default function PatientProfile() {
  const q = useQuery(getProfile);
  const [form, setForm] = useState(null);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    if (q.data) setForm({ ...q.data, notification_prefs: q.data.notification_prefs || {} });
  }, [q.data]);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const setPref = (k) => (v) => setForm({ ...form, notification_prefs: { ...form.notification_prefs, [k]: v } });

  async function save() {
    try {
      await updateProfile(form);
      setMsg('Saved.');
    } catch (e) {
      setMsg(e.message);
    }
  }

  return (
    <>
      <PageTitle title="Profile & Settings" subtitle="Manage your personal details and preferences." />
      <Async q={q}>
        {() =>
          form && (
            <div className={profileGrid}>
              <Card>
                <div className="mb-[25px] flex items-center gap-3.5"><Avatar name={form.name} size="lg" /><div><h3 className={cardTitle}>{form.name}</h3><Tag tone="mint">Patient</Tag></div></div>
                <div className="grid gap-x-[15px] md:grid-cols-2">
                  {FIELDS.map(([k, label, type]) => <label key={k} className={labelCls}>{label}<input className={inputCls} type={type} value={form[k] || ''} onChange={set(k)} /></label>)}
                  <label className={`${labelCls} md:col-span-2`}>Allergies<textarea className={textareaCls} value={form.allergies || ''} onChange={set('allergies')} /></label>
                  <label className={`${labelCls} md:col-span-2`}>Medical history<textarea className={textareaCls} value={form.history || ''} onChange={set('history')} /></label>
                </div>
                <Button onClick={save}>Save changes</Button>
                {msg && <p className={muted}>{msg}</p>}
              </Card>
              <Card>
                <h3 className={cardTitle}>Notification preferences</h3>
                {PREFS.map(([k, label]) => <div className={prefRow} key={k}><span>{label}</span><Toggle on={!!form.notification_prefs[k]} onChange={setPref(k)} label={label} /></div>)}
              </Card>
            </div>
          )
        }
      </Async>
    </>
  );
}
