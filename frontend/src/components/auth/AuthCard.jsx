import React from 'react';
import Brand from '../layout/Brand';

/** Centered card used by register / verify / forgot / reset pages. */
export default function AuthCard({ title, subtitle, children }) {
  return (
    <div className="grid min-h-screen place-items-center bg-[#f5f9fa] p-[35px] max-md:p-5">
      <div className="w-[min(470px,100%)] rounded-[15px] border border-[#e6eeee] bg-white p-9 shadow-[0_15px_40px_#123d4e10] max-md:p-[22px]">
        <Brand className="mb-[30px] text-brand-800" />
        <h2 className="mb-1.5 font-display text-[28px] font-bold text-[#193f50]">{title}</h2>
        {subtitle && <p className="mb-7 text-[13px] text-[#7c8b92]">{subtitle}</p>}
        {children}
      </div>
    </div>
  );
}
