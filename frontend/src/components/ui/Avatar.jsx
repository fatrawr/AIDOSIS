import React from 'react';
import { initials } from '../../lib/format';

const SIZES = { sm: 'h-10 w-10 text-xs', md: 'h-12 w-12 text-xs', lg: 'h-16 w-16 text-[17px]' };

export default function Avatar({ name, size = 'sm' }) {
  return (
    <div className={`grid flex-none place-items-center rounded-full bg-[#ccece5] font-bold text-[#176d70] ${SIZES[size]}`}>
      {initials(name)}
    </div>
  );
}
