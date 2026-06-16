import React from 'react';

export function Table({ children }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-xs">
        {children}
      </table>
    </div>
  );
}

export function TableHead({ children }) {
  return (
    <thead>
      <tr className="border-b border-zinc-200 bg-zinc-50/30 text-zinc-500 uppercase font-medium">
        {children}
      </tr>
    </thead>
  );
}

export function TableBody({ children }) {
  return (
    <tbody className="divide-y divide-zinc-200">
      {children}
    </tbody>
  );
}

export function TableRow({ children }) {
  return (
    <tr className="hover:bg-zinc-50/50 transition-colors">
      {children}
    </tr>
  );
}

export function TableCell({ children, isHeader = false }) {
  const cellClass = "px-6 py-3.5";
  return isHeader ? (
    <th className={`${cellClass} font-medium`}>{children}</th>
  ) : (
    <td className={`${cellClass} text-zinc-600`}>{children}</td>
  );
}

export function TableCellHeader({ children }) {
  return (
    <th className="px-6 py-3 font-medium">{children}</th>
  );
}
