import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import useQuery from '../../hooks/useQuery';
import { getDoctorFilters, listDoctors, searchDiseases } from '../../services/patientService';
import Async from '../../components/ui/Async';
import PageTitle from '../../components/ui/PageTitle';
import DoctorCard from '../../components/doctors/DoctorCard';
import '../../styles/components.css';
import '../../styles/doctors.css';

export default function Doctors() {
  const [params] = useSearchParams(); // ?specialty=&from=triage pre-filters the list
  const [filters, setFilters] = useState({ q: '', specialty: params.get('specialty') || '', city: '', availability: '' });
  const options = useQuery(getDoctorFilters);
  const doctors = useQuery(() => listDoctors(filters), [filters]);
  const diseases = useQuery(() => (filters.q ? searchDiseases(filters.q) : Promise.resolve([])), [filters.q]);
  const set = (k) => (e) => setFilters({ ...filters, [k]: e.target.value });

  return (
    <>
      <PageTitle title="Find a doctor" subtitle="Search by doctor name, specialty or disease." />
      {params.get('from') === 'triage' && <p className="state-msg">Filtered from your AI consultation.</p>}
      <div className="filter-row" style={{ gridTemplateColumns: 'repeat(4,minmax(0,1fr))' }}>
        <input value={filters.q} onChange={set('q')} placeholder="Search" className="rounded-lg border border-[#dfe8e9] bg-white p-3 text-sm" />
        <select value={filters.specialty} onChange={set('specialty')}>
          <option value="">All specialties</option>
          {(options.data?.specialties || []).map((s) => <option key={s}>{s}</option>)}
        </select>
        <select value={filters.city} onChange={set('city')}>
          <option value="">Any city</option>
          {(options.data?.cities || []).map((c) => <option key={c}>{c}</option>)}
        </select>
        <select value={filters.availability} onChange={set('availability')}>
          <option value="">Any time</option>
          <option value="today">Today</option>
          <option value="this_week">This week</option>
        </select>
      </div>
      {(diseases.data || []).length > 0 && (
        <p className="mb-4 flex flex-wrap gap-3 text-xs">
          Diseases:
          {diseases.data.map((d) => <Link key={d.slug} className="inline-link" to={`/patient/doctors/disease/${d.slug}`}>{d.name}</Link>)}
        </p>
      )}
      <Async q={doctors} isEmpty={(d) => !d.length} emptyText="No doctors match these filters.">
        {(list) => <div className="doctor-list">{list.map((d) => <DoctorCard key={d.id} doctor={d} />)}</div>}
      </Async>
    </>
  );
}
