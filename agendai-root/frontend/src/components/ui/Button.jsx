import React from 'react';

export function PrimaryButton({ children, onClick, className = '', ...props }) {
  return (
    <button 
      onClick={onClick}
      className={`inline-flex items-center justify-center h-9 px-4 rounded-md bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-500 transition-colors shadow-sm ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({ children, onClick, className = '', ...props }) {
  return (
    <button 
      onClick={onClick}
      className={`inline-flex items-center justify-center h-9 px-4 rounded-md bg-white border border-zinc-200 text-zinc-700 text-sm font-medium hover:bg-zinc-50 transition-colors shadow-sm ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function DangerButton({ children, onClick, className = '', ...props }) {
  return (
    <button 
      onClick={onClick}
      className={`h-9 px-3 text-xs font-medium text-red-600 border border-red-200 bg-red-50/50 hover:bg-red-50 rounded-md transition-colors ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function SuccessButton({ children, onClick, className = '', ...props }) {
  return (
    <button 
      onClick={onClick}
      className={`px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-medium rounded-lg text-xs shadow transition-all transform hover:-translate-y-0.5 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
