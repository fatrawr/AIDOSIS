import React from 'react';
import Button from './Button';

/** Renders loading / error / empty states, else children(data). */
export default function Async({ q, isEmpty, emptyText = 'Nothing to show yet.', children }) {
  if (q.loading) return <p className="state-msg">Loading…</p>;
  if (q.error)
    return (
      <div className="state-msg error">
        <p>{q.error}</p>
        <Button variant="outline" onClick={q.reload}>Retry</Button>
      </div>
    );
  if (isEmpty ? isEmpty(q.data) : !q.data) return <p className="state-msg">{emptyText}</p>;
  return children(q.data);
}
