import React from 'react';

export default function Card({ children, className = '' }) {
  return (
    <section className={`mb-5 rounded-[13px] border border-line bg-white p-[17px] shadow-soft md:p-[22px] ${className}`}>
      {children}
    </section>
  );
}
