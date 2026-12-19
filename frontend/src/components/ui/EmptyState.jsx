import React from 'react';

export default function EmptyState({ icon: Icon, title, text }) {
  return (
    <div className="p-[35px] text-center text-[#789097]">
      {Icon && <Icon className="mx-auto text-[#2b9a6b]" />}
      <h3 className="my-2">{title}</h3>
      {text && <p>{text}</p>}
    </div>
  );
}
