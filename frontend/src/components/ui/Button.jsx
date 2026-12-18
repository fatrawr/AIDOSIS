import React from 'react';

export default function Button({ children, onClick, variant = 'primary', icon: Icon, disabled = false, type = 'button' }) {
  return (
    <button type={type} disabled={disabled} onClick={onClick} className={`btn ${variant}`}>
      {Icon && <Icon size={16} />}
      {children}
    </button>
  );
}
