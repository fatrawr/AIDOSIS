import React from 'react';
import Logo from '../ui/Logo';

export default function ChatMessage({ role, content }) {
  if (role === 'user')
    return <div className="mb-5 ml-auto max-w-[78%] rounded-[12px_12px_3px_12px] bg-brand-600 px-4 py-3.5 text-[13px] text-white">{content}</div>;
  return (
    <div className="mb-[17px] flex items-center gap-3">
      <span className="grid h-[34px] w-[34px] flex-none place-items-center rounded-full bg-[#e5f5f1] text-[#168486]"><Logo size={22} /></span>
      <div className="rounded-xl border border-[#e7eeee] px-[15px] py-[13px] text-[13px] text-[#536a73]">{content}</div>
    </div>
  );
}
