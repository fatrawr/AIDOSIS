import React from 'react';

export default function ConsentOption({ active, onSelect, title, text }) {
  return (
    <label className={`mb-[9px] flex cursor-pointer items-start gap-2.5 rounded-[9px] border p-3.5 ${active ? 'border-[#6aa9a5] bg-[#f2faf8]' : 'border-[#e6eded]'}`}>
      <input type="radio" checked={active} onChange={onSelect} className="mt-[3px] accent-[#187f82]" />
      <span className="text-[11px]">
        <b className="block">{title}</b>
        {text && <small className="mt-1 block text-[#829097]">{text}</small>}
      </span>
    </label>
  );
}
