import React from 'react';

export default function EmptyState({ icon: Icon, title, text }) {
  return (
    <div className="empty-state">
      {Icon && <Icon />}
      <h3>{title}</h3>
      {text && <p>{text}</p>}
    </div>
  );
}
