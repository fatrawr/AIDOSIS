import React from 'react';

export default function Toggle({ on, onChange, label, disabled }) {
  return (
    <button
      type="button"
      disabled={disabled}
      aria-label={label}
      aria-pressed={on}
      onClick={() => onChange(!on)}
      className={`h-[22px] w-[38px] flex-none rounded-full p-[3px] transition ${on ? 'bg-brand-600' : 'bg-[#d7e0e3]'}`}
    >
      <span className={`block h-4 w-4 rounded-full bg-white transition-transform ${on ? 'translate-x-4' : ''}`} />
    </button>
  );
}
