import React from 'react';

export function MisionSection() {
  return (
    <section id="mision" className="py-16 border-t border-zinc-200/60 bg-white">
      <div className="container mx-auto max-w-5xl px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-4">
          <div className="text-xs font-bold text-indigo-600 tracking-wider uppercase">Filosofía AgendAI</div>
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            Nacimos para que los negocios locales compitan al más alto nivel tecnológico.
          </h2>
          <p className="text-sm text-zinc-500 leading-relaxed">
            Sabemos que un negocio local pierde hasta el 30% de sus ingresos si no responde un mensaje de WhatsApp en los primeros 5 minutos. AgendAI elimina esa fricción de raíz actuando como un cerebro inteligente autónomo.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4">
          <div className="p-4 rounded-xl border border-zinc-100 bg-zinc-50/50 flex gap-4 items-start">
            <div className="h-8 w-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold shrink-0 text-sm">01</div>
            <div>
              <h4 className="text-sm font-semibold text-zinc-900">Procesamiento de Lenguaje</h4>
              <p className="text-xs text-zinc-500 mt-1">Entiende textos complejos, con errores ortográficos y lenguaje informal sin perder precisión.</p>
            </div>
          </div>
          <div className="p-4 rounded-xl border border-zinc-100 bg-zinc-50/50 flex gap-4 items-start">
            <div className="h-8 w-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold shrink-0 text-sm">02</div>
            <div>
              <h4 className="text-sm font-semibold text-zinc-900">Sincronización de Estado</h4>
              <p className="text-xs text-zinc-500 mt-1">Conexión instantánea bidireccional entre el chat del cliente y tu base de datos operativa.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
