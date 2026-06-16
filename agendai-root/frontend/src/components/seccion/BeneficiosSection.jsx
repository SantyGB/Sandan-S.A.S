import React from 'react';

export function BeneficiosSection() {
  return (
    <section id="beneficios" className="py-20 bg-white">
      <div className="container mx-auto max-w-5xl px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 border border-zinc-200/80 rounded-2xl bg-zinc-50/30 hover:border-zinc-300 hover:bg-zinc-50 transition-all duration-300">
            <div className="h-8 w-8 rounded-lg bg-zinc-900 text-white flex items-center justify-center font-bold text-xs mb-4">✓</div>
            <h3 className="font-bold text-sm text-zinc-900">Cero Clientes Perdidos</h3>
            <p className="mt-2 text-xs text-zinc-500 leading-relaxed">Olvídate de revisar chats a la medianoche. La IA consolida el agendamiento de forma autónoma con disponibilidad absoluta.</p>
          </div>
          <div className="p-5 border border-zinc-200/80 rounded-2xl bg-zinc-50/30 hover:border-zinc-300 hover:bg-zinc-50 transition-all duration-300">
            <div className="h-8 w-8 rounded-lg bg-zinc-900 text-white flex items-center justify-center font-bold text-xs mb-4">⚡</div>
            <h3 className="font-bold text-sm text-zinc-900">Ahorro de Tiempo Absoluto</h3>
            <p className="mt-2 text-xs text-zinc-500 leading-relaxed">Tu equipo de trabajo técnico se enfoca en la ejecución del servicio mientras la automatización opera en paralelo.</p>
          </div>
          <div className="p-5 border border-zinc-200/80 rounded-2xl bg-zinc-50/30 hover:border-zinc-300 hover:bg-zinc-50 transition-all duration-300">
            <div className="h-8 w-8 rounded-lg bg-zinc-900 text-white flex items-center justify-center font-bold text-xs mb-4">⚿</div>
            <h3 className="font-bold text-sm text-zinc-900">Panel Centralizado</h3>
            <p className="mt-2 text-xs text-zinc-500 leading-relaxed">Monitorea flujos, métricas de retención y estadísticas clave desde un entorno web limpio sin complejidades operativas.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
