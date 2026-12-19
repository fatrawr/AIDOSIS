import React from 'react';

const VARIANTS = {
  primary: 'border-brand-600 bg-brand-600 text-white hover:bg-[#126c70]',
  outline: 'border-field bg-white text-[#255160] hover:bg-[#f2f8f7]',
  light: 'border-transparent bg-white text-brand-800',
  danger: 'border-[#edcece] bg-white text-[#b34b4b]',
};

/** Class string for anything that should look like a button (Links, labels). */
export const buttonClass = (variant = 'primary', small = false, extra = '') =>
  `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border text-xs font-bold transition disabled:cursor-not-allowed disabled:opacity-55 ${
    small ? 'px-3 py-2 text-[11px]' : 'px-4 py-[11px]'
  } ${VARIANTS[variant] || VARIANTS.primary} ${extra}`;

export default function Button({ children, onClick, variant = 'primary', small, icon: Icon, disabled = false, type = 'button', className = '' }) {
  return (
    <button type={type} disabled={disabled} onClick={onClick} className={buttonClass(variant, small, className)}>
      {Icon && <Icon size={16} />}
      {children}
    </button>
  );
}
