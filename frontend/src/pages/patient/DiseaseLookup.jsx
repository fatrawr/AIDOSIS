import React from 'react';
import { useParams } from 'react-router-dom';
import useQuery from '../../hooks/useQuery';
import { getDisease } from '../../services/patientService';
import Async from '../../components/ui/Async';
import Card from '../../components/ui/Card';
import PageTitle from '../../components/ui/PageTitle';
import Tag from '../../components/ui/Tag';
import DoctorCard from '../../components/doctors/DoctorCard';
import '../../styles/components.css';
import '../../styles/doctors.css';

export default function DiseaseLookup() {
  const { slug } = useParams();
  const q = useQuery(() => getDisease(slug), [slug]);

  return (
    <Async q={q}>
      {(d) => (
        <>
          <PageTitle title={d.name} subtitle="Overview from cited sources" />
          <Card>
            <p>{d.overview}</p>
            <div className="chips">
              {(d.sources || []).map((s) => (
                <a key={s.url} href={s.url} target="_blank" rel="noreferrer"><Tag tone="mint">{s.name}</Tag></a>
              ))}
            </div>
          </Card>
          <Card>
            <h3>Matched specialties</h3>
            <div className="chips">{(d.specialties || []).map((s) => <Tag key={s}>{s}</Tag>)}</div>
          </Card>
          <div className="doctor-list">{(d.doctors || []).map((doc) => <DoctorCard key={doc.id} doctor={doc} />)}</div>
        </>
      )}
    </Async>
  );
}
