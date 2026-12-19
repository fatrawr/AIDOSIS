import React, { useId } from 'react';

/** Four-leaf clover mark. Colour comes from `currentColor`; the centre is cut out so it works on any background. */
export default function Logo({ size = 24, className = '' }) {
  const id = useId();
  const petal = 'M50 50 C50 30 38 8 22 8 C8 8 8 24 13 35 C20 47 36 50 50 50Z';
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} style={{ display: 'block' }} aria-hidden="true">
      <mask id={id}>
        <rect width="100" height="100" fill="#fff" />
        <circle cx="50" cy="50" r="9" fill="#000" />
      </mask>
      <g fill="currentColor" mask={`url(#${id})`}>
        {[0, 90, 180, 270].map((r) => (
          <path key={r} d={petal} transform={`rotate(${r} 50 50)`} />
        ))}
      </g>
    </svg>
  );
}
