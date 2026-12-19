import React from 'react';
import { Link, useParams } from 'react-router-dom';
import useQuery from '../../hooks/useQuery';
import { getDoctor } from '../../services/patientService';
import { formatDateTime } from '../../lib/format';
import Async from '../../components/ui/Async';
import Avatar from '../../components/ui/Avatar';
import Card from '../../components/ui/Card';
import PageTitle from '../../components/ui/PageTitle';
import { cardTitle, muted, prefRow, profileGrid } from '../../components/ui/styles';
import { buttonClass } from '../../components/ui/Button';

export default function PatientDoctorProfile() {
  const { id } = useParams();
  const q = useQuery(() => getDoctor(id), [id]);

  return (
    <Async q={q}>
      {(d) => (
        <>
          <PageTitle title={d.name} subtitle={[d.specialty, d.clinic].filter(Boolean).join(' · ')} action={<Link className={buttonClass()} to={`/patient/doctors/${id}/book`}>Book appointment</Link>} />
          <div className={profileGrid}>
            <Card>
              <div className="mb-[25px] flex items-center gap-3.5"><Avatar name={d.name} size="lg" /><div><h3 className={cardTitle}>{d.name}</h3><p className={muted}>{d.qualifications}</p></div></div>
              <p>{d.about}</p>
            </Card>
            <Card>
              <h3 className={cardTitle}>Available slots</h3>
              {(d.slots || []).map((s) => <div className={prefRow} key={s.id}>{formatDateTime(s.start)}</div>)}
            </Card>
          </div>
        </>
      )}
    </Async>
  );
}
