import React from 'react';

export default function PageTitle({ title, subtitle, action }) {
  return (
    <div className="mb-[21px] flex items-start justify-between gap-[18px] md:mb-7">
      <div>
        <h1 className="mb-1.5 font-display text-[25px] font-bold text-[#163f50] md:text-[30px]">{title}</h1>
        {subtitle && <p className="text-xs text-[#75858d] md:text-sm">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
