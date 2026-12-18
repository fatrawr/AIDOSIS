import React from 'react';

export default function Tabs({ tabs, value, onChange }) {
  return (
    <div className="tab-row">
      {tabs.map((t) => (
        <button key={t} type="button" className={value === t ? 'active' : ''} onClick={() => onChange(t)}>
          {t}
        </button>
      ))}
    </div>
  );
}
