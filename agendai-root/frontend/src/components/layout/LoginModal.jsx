import React from 'react';
import { TextInput, PasswordInput } from '../ui/Input';
import { Modal } from '../ui/Modal';

export function LoginModal({ isOpen, onClose, correo, onCorreoChange, onSubmit }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(e);
    // El modal se cerrará desde el componente padre
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      {/* Encabezado Login */}
      <div className="space-y-1 mb-6">
        <h3 className="text-xl font-bold tracking-tight text-zinc-950">Ingresar a AgendAI</h3>
        <p className="text-xs text-zinc-500">Introduce tu correo para acceder al panel de tu negocio.</p>
      </div>

      {/* Formulario */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <TextInput 
          label="Correo Electrónico"
          id="email"
          type="email"
          required
          placeholder="nombre@tunegocio.com" 
          value={correo}
          onChange={onCorreoChange}
        />
        <PasswordInput 
          label="Contraseña"
          id="password"
          required
          placeholder="••••••••" 
        />
        <button 
          type="submit"
          className="w-full h-9 inline-flex items-center justify-center rounded-md bg-zinc-950 text-white text-sm font-medium hover:bg-zinc-900 transition-colors shadow-sm mt-2"
        >
          Entrar al Dashboard
        </button>
      </form>
    </Modal>
  );
}
