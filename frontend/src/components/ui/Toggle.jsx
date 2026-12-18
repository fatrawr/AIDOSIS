import React from 'react';

export default function Toggle({ on, onChange, label, disabled }) {
  return (
    <button type="button" disabled={disabled} aria-label={label} aria-pressed={on} onClick={() => onChange(!on)} className={`toggle ${on ? 'on' : ''}`}>
      <span />
    </button>
  );
}
