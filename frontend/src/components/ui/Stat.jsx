import React from 'react';
import Card from './Card';

const TONES = {
  teal: 'bg-[#e4f3f1] text-brand-600',
  green: 'bg-[#e1f8ed] text-[#23915f]',
  blue: 'bg-[#e7f1fa] text-[#4c81a8]',
  yellow: 'bg-[#fff3d5] text-[#ad8526]',
  mint: 'bg-[#e3f5f0] text-brand-600',
};

export default function Stat({ label, value, sub, icon: Icon, tone = 'teal' }) {
  return (
    <Card className="!mb-0 flex min-h-[126px] items-start gap-[13px] max-md:min-h-0">
      <div className={`grid h-[39px] w-[39px] flex-none place-items-center rounded-[11px] ${TONES[tone]}`}>
        <Icon size={19} />
      </div>
      <div>
        <span className="text-[10px] font-bold tracking-[1.1px] text-soft">{label}</span>
        <h3 className="mb-[3px] mt-[7px] text-base">{value}</h3>
        {sub && <p className="text-[11px] leading-[1.45] text-[#829099]">{sub}</p>}
      </div>
    </Card>
  );
}
