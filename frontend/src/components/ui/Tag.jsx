import React from 'react';

const TONES = {
  neutral: 'bg-[#edf2f3] text-[#687a81]',
  mint: 'bg-[#e3f3f0] text-[#23777a]',
  green: 'bg-[#ddf8e9] text-[#26815a]',
  red: 'bg-[#ffe4e4] text-[#b44848]',
  yellow: 'bg-[#fff0c9] text-[#98711c]',
};

export default function Tag({ children, tone = 'neutral' }) {
  return (
    <span className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-[5px] text-[10px] font-bold ${TONES[tone]}`}>
      {children}
    </span>
  );
}
