import React from 'react';

export default function Segmented({ options, value, onChange }) {
  return (
    <div className="my-[22px] grid rounded-[9px] bg-[#e6f3f1] p-1" style={{ gridTemplateColumns: `repeat(${options.length},1fr)` }}>
      {options.map((o) => (
        <button
          key={o}
          type="button"
          onClick={() => onChange(o)}
          className={`rounded-[7px] p-[11px] text-xs font-bold capitalize ${value === o ? 'bg-white text-brand-800 shadow-[0_2px_6px_#163f5018]' : 'text-[#42616b]'}`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}
