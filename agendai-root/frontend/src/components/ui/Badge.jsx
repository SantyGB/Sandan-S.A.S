import React from 'react';

export function Badge({ children, variant = 'default' }) {
  const variants = {
    default: 'bg-indigo-50 text-indigo-700 ring-indigo-700/10',
    success: 'bg-emerald-100 text-emerald-800',
    warning: 'bg-amber-100 text-amber-800',
  };

  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ring-1 ring-inset ${variants[variant]}`}>
      {children}
    </span>
  );
}

export function BadgeWithRing({ children, variant = 'default' }) {
  const variants = {
    default: 'inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-700/10',
    success: 'inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-700/10',
  };

  return (
    <span className={variants[variant]}>
      {children}
    </span>
  );
}
