import React from 'react';
import Card from './Card';

export default function Stat({ label, value, sub, icon: Icon, tone = 'teal' }) {
  return (
    <Card className="stat-card">
      <div className={`stat-icon ${tone}`}>
        <Icon size={19} />
      </div>
      <div>
        <span className="eyebrow">{label}</span>
        <h3>{value}</h3>
        {sub && <p>{sub}</p>}
      </div>
    </Card>
  );
}
