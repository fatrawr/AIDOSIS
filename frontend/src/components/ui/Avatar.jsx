import React from 'react';
import { initials } from '../../lib/format';

export default function Avatar({ name, className = '' }) {
  return <div className={`avatar ${className}`}>{initials(name)}</div>;
}
