import React from 'react';
import { Link } from 'react-router-dom';
import Avatar from '../ui/Avatar';
import Card from '../ui/Card';
import { buttonClass } from '../ui/Button';

export default function DoctorCard({ doctor }) {
  return (
    <Card className="!mb-3.5 flex items-center gap-[13px] !p-[17px]">
      <Avatar name={doctor.name} size="md" />
      <div className="min-w-0 flex-1">
        <strong className="block text-[13px]">{doctor.name}</strong>
        <span className="my-1 block text-[11px] text-[#75858d]">{[doctor.specialty, doctor.clinic, doctor.city].filter(Boolean).join(' · ')}</span>
        {doctor.next_slot && <small className="block text-[10px] text-brand-600">{doctor.next_slot}</small>}
      </div>
      <Link to={`/patient/doctors/${doctor.id}`} className={buttonClass('outline')}>View profile</Link>
    </Card>
  );
}
