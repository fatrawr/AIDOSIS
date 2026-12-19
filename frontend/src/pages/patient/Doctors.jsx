import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import useQuery from '../../hooks/useQuery';
import { getDoctorFilters, listDoctors, searchDiseases } from '../../services/patientService';
import Async from '../../components/ui/Async';
import PageTitle from '../../components/ui/PageTitle';
import DoctorCard from '../../components/doctors/DoctorCard';
import { inputCls, linkCls } from '../../components/ui/styles';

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
      {params.get('from') === 'triage' && <p className="p-7 text-center text-[13px] text-[#789097]">Filtered from your AI consultation.</p>}
      <div className="mb-[22px] grid gap-3 md:grid-cols-4">
        <input value={filters.q} onChange={set('q')} placeholder="Search" className={inputCls} />
        <select className={inputCls} value={filters.specialty} onChange={set('specialty')}>
          <option value="">All specialties</option>
          {(options.data?.specialties || []).map((s) => <option key={s}>{s}</option>)}
        </select>
        <select className={inputCls} value={filters.city} onChange={set('city')}>
          <option value="">Any city</option>
          {(options.data?.cities || []).map((c) => <option key={c}>{c}</option>)}
        </select>
        <select className={inputCls} value={filters.availability} onChange={set('availability')}>
          <option value="">Any time</option>
          <option value="today">Today</option>
          <option value="this_week">This week</option>
        </select>
      </div>
      {(diseases.data || []).length > 0 && (
        <p className="mb-4 flex flex-wrap gap-3 text-xs">
          Diseases:
          {diseases.data.map((d) => <Link key={d.slug} className={linkCls} to={`/patient/doctors/disease/${d.slug}`}>{d.name}</Link>)}
        </p>
      )}
      <Async q={doctors} isEmpty={(d) => !d.length} emptyText="No doctors match these filters.">
        {(list) => <div>{list.map((d) => <DoctorCard key={d.id} doctor={d} />)}</div>}
      </Async>
    </>
  );
}
