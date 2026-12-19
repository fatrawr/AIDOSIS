import React from 'react';
import Logo from '../ui/Logo';

export default function Brand({ className = '' }) {
  return (
    <div className={`flex items-center gap-[9px] text-[15px] font-bold tracking-[2px] ${className}`}>
      <span className="text-[#8ad5c9]"><Logo size={28} /></span>
      <span>AIDOSIS</span>
    </div>
  );
}
