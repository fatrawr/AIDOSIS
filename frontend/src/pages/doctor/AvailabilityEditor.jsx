import React from 'react';
import { checkLabel, inputCls, prefRow } from '../../components/ui/styles';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

/** value: [{ day, enabled, start, end }] */
export default function AvailabilityEditor({ value = [], onChange }) {
  const byDay = Object.fromEntries(value.map((s) => [s.day, s]));
  const update = (day, patch) => {
    const next = { day, enabled: false, start: '', end: '', ...byDay[day], ...patch };
    onChange([...value.filter((s) => s.day !== day), next]);
  };
  return DAYS.map((day) => {
    const s = byDay[day] || {};
    return (
      <div className={prefRow} key={day}>
        <label className={checkLabel}>
          <input type="checkbox" checked={!!s.enabled} onChange={(e) => update(day, { enabled: e.target.checked })} />
          {day}
        </label>
        <span className="flex gap-2">
          <input className={`${inputCls} !w-auto !p-2`} type="time" value={s.start || ''} onChange={(e) => update(day, { start: e.target.value })} disabled={!s.enabled} />
          <input className={`${inputCls} !w-auto !p-2`} type="time" value={s.end || ''} onChange={(e) => update(day, { end: e.target.value })} disabled={!s.enabled} />
        </span>
      </div>
    );
  });
}
