import React, { useEffect, useState } from 'react';
import useQuery from '../../hooks/useQuery';
import { getProfile, updateProfile } from '../../services/doctorService';
import Async from '../../components/ui/Async';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import PageTitle from '../../components/ui/PageTitle';
import AvailabilityEditor from './AvailabilityEditor';
import { inputCls, labelCls, textareaCls, cardTitle, muted, profileGrid } from '../../components/ui/styles';

const FIELDS = [['name', 'Full name'], ['specialty', 'Specialty'], ['qualifications', 'Qualifications'], ['clinic', 'Clinic'], ['city', 'City']];

export default function DoctorProfile() {
  const q = useQuery(getProfile);
  const [form, setForm] = useState(null);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    if (q.data) setForm({ ...q.data, weekly_slots: q.data.weekly_slots || [] });
  }, [q.data]);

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
      <PageTitle title="Profile & Availability" subtitle="Manage your professional details and weekly slots." />
      <Async q={q}>
        {() =>
          form && (
            <div className={profileGrid}>
              <Card>
                <h3 className={cardTitle}>Professional profile</h3>
                <div className="grid gap-x-[15px] md:grid-cols-2">
                  {FIELDS.map(([k, label]) => <label key={k} className={labelCls}>{label}<input className={inputCls} value={form[k] || ''} onChange={(e) => setForm({ ...form, [k]: e.target.value })} /></label>)}
                  <label className={`${labelCls} md:col-span-2`}>About<textarea className={textareaCls} value={form.about || ''} onChange={(e) => setForm({ ...form, about: e.target.value })} /></label>
                </div>
              </Card>
              <Card>
                <h3 className={cardTitle}>Weekly availability</h3>
                <AvailabilityEditor value={form.weekly_slots} onChange={(weekly_slots) => setForm({ ...form, weekly_slots })} />
              </Card>
              <div><Button onClick={save}>Save profile</Button>{msg && <p className={muted}>{msg}</p>}</div>
            </div>
          )
        }
      </Async>
    </>
  );
}
