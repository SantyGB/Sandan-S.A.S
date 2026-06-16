import React from 'react';

export function TextInput({ label, id, type = 'text', placeholder, value, onChange, required = false, ...props }) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-medium text-zinc-700" htmlFor={id}>
        {label}
      </label>
      <input 
        id={id}
        type={type} 
        required={required}
        placeholder={placeholder} 
        value={value}
        onChange={onChange}
        className="w-full h-9 rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
        {...props}
      />
    </div>
  );
}

export function PasswordInput({ label, id, placeholder, value, onChange, required = false, ...props }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <label className="text-xs font-medium text-zinc-700" htmlFor={id}>
          {label}
        </label>
        <a href="#" className="text-[11px] text-indigo-600 hover:underline">¿La olvidaste?</a>
      </div>
      <input 
        id={id}
        type="password" 
        required={required}
        placeholder={placeholder} 
        value={value}
        onChange={onChange}
        className="w-full h-9 rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
        {...props}
      />
    </div>
  );
}
