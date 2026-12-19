import React from 'react';
import useQuery from '../../hooks/useQuery';
import { getConsents, setConsent } from '../../services/patientService';
import { formatDateTime } from '../../lib/format';
import Async from '../../components/ui/Async';
import Card from '../../components/ui/Card';
import PageTitle from '../../components/ui/PageTitle';
import Toggle from '../../components/ui/Toggle';
import { cardTitle, muted, prefRow, tableCls } from '../../components/ui/styles';

/** Matrix: rows = doctor/appointment, columns = reports + AI summary. */
export default function Privacy() {
  const q = useQuery(getConsents);

  async function change(row, item, granted) {
    await setConsent({ appointment_id: row.appointment_id, doctor_id: row.doctor_id, item_type: item.type, item_id: item.id, granted });
    q.reload();
  }

  return (
    <>
      <PageTitle title="Privacy & Consent" subtitle="You decide who sees your records and AI summaries." />
      <Async q={q} isEmpty={(d) => !d.rows?.length} emptyText="No consent records yet.">
        {(d) => {
          const columns = [...new Map(d.rows.flatMap((r) => r.items).map((i) => [`${i.type}:${i.id}`, i])).values()];
          return (
            <>
              <Card className="overflow-x-auto">
                <table className={tableCls}>
                  <thead>
                    <tr><th>DOCTOR / APPOINTMENT</th>{columns.map((c) => <th key={`${c.type}:${c.id}`}>{c.label.toUpperCase()}</th>)}</tr>
                  </thead>
                  <tbody>
                    {d.rows.map((row) => (
                      <tr key={`${row.doctor_id}:${row.appointment_id}`}>
                        <td>{row.doctor_name} · {formatDateTime(row.scheduled_at)}</td>
                        {columns.map((c) => {
                          const item = row.items.find((i) => i.type === c.type && i.id === c.id);
                          return <td key={`${c.type}:${c.id}`}>{item ? <Toggle on={item.granted} onChange={(v) => change(row, item, v)} label={c.label} /> : '—'}</td>;
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
              <Card>
                <h3 className={cardTitle}>Change log</h3>
                {(d.log || []).map((l) => <div className={prefRow} key={l.id}><span>{l.text}</span><span className={muted}>{formatDateTime(l.at)}</span></div>)}
              </Card>
            </>
          );
        }}
      </Async>
    </>
  );
}
