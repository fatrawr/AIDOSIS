import React from 'react';

/** File row: icon + name/sub on the left, `right` node on the right. */
export default function ReportRow({ type, name, sub, right }) {
  return (
    <div className="flex items-center gap-3.5 border-b border-[#eff2f3] py-3.5 last:border-0">
      <div className="grid h-12 w-[42px] flex-none place-items-center rounded-[7px] bg-[#e5f4f1] text-[10px] font-bold text-brand-600">{type}</div>
      <div className="min-w-0 flex-1">
        <strong className="block text-xs">{name}</strong>
        {sub && <small className="mt-[5px] block text-[10px] text-[#849198]">{sub}</small>}
      </div>
      {right}
    </div>
  );
}
