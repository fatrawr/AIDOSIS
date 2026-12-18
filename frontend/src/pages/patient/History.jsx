import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import useQuery from '../../hooks/useQuery';
import { listConsultations } from '../../services/patientService';
import { formatDateTime, severityTone } from '../../lib/format';
import Async from '../../components/ui/Async';
import Card from '../../components/ui/Card';
import PageTitle from '../../components/ui/PageTitle';
import Tag from '../../components/ui/Tag';
import '../../styles/components.css';
import '../../styles/doctors.css';
import '../../styles/dashboard.css';

export default function History() {
  const [filters, setFilters] = useState({ from: '', to: '', severity: '' });
  const q = useQuery(() => listConsultations(filters), [filters]);
  const set = (k) => (e) => setFilters({ ...filters, [k]: e.target.value });

  return (
    <>
      <PageTitle title="Consultation history" subtitle="Your past AI consultations." />
      <div className="filter-row">
        <input type="date" aria-label="From" value={filters.from} onChange={set('from')} className="rounded-lg border border-[#dfe8e9] bg-white p-3 text-sm" />
        <input type="date" aria-label="To" value={filters.to} onChange={set('to')} className="rounded-lg border border-[#dfe8e9] bg-white p-3 text-sm" />
        <select value={filters.severity} onChange={set('severity')}>
          <option value="">All severities</option>
          <option value="mild">Mild</option>
          <option value="moderate">Moderate</option>
          <option value="serious">Serious</option>
        </select>
      </div>
      <Async q={q} isEmpty={(d) => !d.length} emptyText="No consultations found.">
        {(items) => (
          <Card>
            {items.map((c) => (
              <Link className="recent-row" key={c.id} to={`/patient/history/${c.id}`}>
                <Tag tone={severityTone(c.severity)}>{c.severity}</Tag>
                <strong>{c.title}</strong>
                <span>{formatDateTime(c.created_at)}</span>
                <ChevronRight size={15} />
              </Link>
            ))}
          </Card>
        )}
      </Async>
    </>
  );
}
