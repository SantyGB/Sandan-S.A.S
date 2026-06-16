// src/components/seccion/sandan/SandanCTA.jsx

export default function SandanCTA() {
  return (
    <section className="relative py-28 px-4 overflow-hidden">

      {/* Glow central */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(37,99,235,0.07) 0%, transparent 70%)' }}
      />
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto text-center">

        <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-8 rounded-full
                        border border-[#2563EB]/20 bg-[#2563EB]/6 text-[#3B82F6]
                        text-xs font-mono font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] animate-pulse inline-block" />
          diagnóstico sin costo
        </div>

        <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-tight mb-5">
          ¿Listo para dejar de hacer{' '}
          <span className="text-neon-gradient">trabajo que puede automatizarse?</span>
        </h2>

        <p className="text-zinc-400 text-lg leading-relaxed mb-10 max-w-xl mx-auto">
          Hablamos 30 minutos, mapeamos sus procesos y le decimos exactamente qué podemos
          automatizar y cuánto le va a costar.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <a href="mailto:contacto@sandan.co"
             className="inline-flex items-center gap-2 px-8 py-4 rounded-lg
                        bg-[#2563EB] hover:bg-[#3B82F6] text-white font-bold text-base
                        transition-all duration-200 hover:-translate-y-0.5
                        no-underline"
             style={{ boxShadow: '0 0 40px rgba(37,99,235,0.25)' }}>
            Agendar diagnóstico gratuito
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
          <a href="https://wa.me/57XXXXXXXXXX"
             target="_blank" rel="noopener noreferrer"
             className="inline-flex items-center gap-2 px-8 py-4 rounded-lg
                        border border-zinc-700 text-zinc-300 hover:border-zinc-500 hover:text-zinc-100
                        font-medium text-base transition-all duration-200 no-underline">
            {/* WhatsApp icon */}
            <svg className="w-5 h-5 text-emerald-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.128.558 4.127 1.532 5.86L0 24l6.334-1.508A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.006-1.374l-.36-.213-3.727.977.994-3.634-.234-.374A9.818 9.818 0 112 12c0 5.421 4.397 9.818 9.818 9.818H12z"/>
            </svg>
            WhatsApp
          </a>
        </div>

        {/* Garantía */}
        <p className="mt-8 text-xs text-zinc-600 font-mono">
          Sin compromiso · Respuesta en menos de 24 horas
        </p>

      </div>
    </section>
  )
}
