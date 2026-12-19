import React from 'react';
import Button from './Button';

/** Renders loading / error / empty states, else children(data). */
export default function Async({ q, isEmpty, emptyText = 'Nothing to show yet.', children }) {
  if (q.loading) return <p className="p-7 text-center text-[13px] text-[#789097]">Loading…</p>;
  if (q.error)
    return (
      <div className="grid justify-items-center gap-3 p-7 text-center text-[13px] text-[#b44848]">
        <p>{q.error}</p>
        <Button variant="outline" onClick={q.reload}>Retry</Button>
      </div>
    );
  if (isEmpty ? isEmpty(q.data) : !q.data) return <p className="p-7 text-center text-[13px] text-[#789097]">{emptyText}</p>;
  return children(q.data);
}
