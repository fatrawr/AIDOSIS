import React from 'react';

export default function Tabs({ tabs, value, onChange }) {
  return (
    <div className="mb-5 flex gap-4 overflow-auto border-b border-[#e6eded] md:gap-6">
      {tabs.map((t) => (
        <button
          key={t}
          type="button"
          onClick={() => onChange(t)}
          className={`border-b-2 pb-3 text-xs font-bold ${value === t ? 'border-brand-600 text-brand-600' : 'border-transparent text-[#829097]'}`}
        >
          {t}
        </button>
      ))}
    </div>
  );
}
