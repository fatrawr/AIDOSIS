import React from 'react';

export default function Card({ children, className = '' }) {
  return (
    <section className={`mb-5 rounded-[13px] border border-line bg-white p-[17px] shadow-[0_1px_3px_rgba(20,60,75,0.06)] md:p-[22px] ${className}`}>
      {children}
    </section>
  );
}