import React from 'react';
import Tag from '../ui/Tag';
import { statusTone } from '../../lib/format';

/** Generic appointment row. `title`/`meta` are strings; `actions` is a node. */
export default function AppointmentRow({ date, title, meta, status, actions }) {
  const d = date ? new Date(date) : null;
  return (
    <div className="flex flex-wrap items-center gap-[9px] border-t border-[#edf1f2] py-[15px] md:gap-[15px]">
      <div className="flex h-[52px] w-[58px] flex-none flex-col items-center justify-center rounded-lg bg-[#e9f5f2] text-brand-600">
        <b className="text-[13px]">{d ? d.getDate() : '—'}</b>
        <small className="text-[9px]">{d ? d.toLocaleString('en', { month: 'short' }) : ''}</small>
      </div>
      <div className="min-w-[55%] flex-1 md:min-w-0">
        <strong className="text-[13px]">{title}</strong>
        <p className="mt-1 text-[11px] text-[#7b8990]">{meta}</p>
      </div>
      {status && <Tag tone={statusTone(status)}>{status}</Tag>}
      {actions}
    </div>
  );
}
