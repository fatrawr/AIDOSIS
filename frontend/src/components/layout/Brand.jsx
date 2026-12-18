import React from 'react';
import Logo from '../ui/Logo';

export default function Brand() {
  return (
    <div className="brand">
      <span className="brand-mark"><Logo size={28} /></span>
      <span>AIDOSIS</span>
    </div>
  );
}