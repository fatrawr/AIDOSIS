import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../ui/Card';
import Avatar from '../ui/Avatar';
import Button from '../ui/Button';
import '../../styles/doctors.css';

export default function DoctorCard({ doctor }) {
  return (
    <Card className="doctor-card">
      <Avatar name={doctor.name} className="doctor-avatar" />
      <div className="doctor-info">
        <strong>{doctor.name}</strong>
        <span>{[doctor.specialty, doctor.clinic, doctor.city].filter(Boolean).join(' · ')}</span>
        {doctor.next_slot && <small>{doctor.next_slot}</small>}
      </div>
      <Link to={`/patient/doctors/${doctor.id}`}>
        <Button variant="outline">View profile</Button>
      </Link>
    </Card>
  );
}
