import React from 'react';

export default function Tag({ children, tone = 'neutral' }) {
  return <span className={`tag ${tone}`}>{children}</span>;
}
