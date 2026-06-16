// src/components/seccion/sandan/SandanProceso.jsx

const PASOS = [
  {
    num:   '01',
    title: 'Diagnóstico',
    desc:  'Mapeamos sus procesos actuales e identificamos dónde la automatización genera más valor inmediato.',
  },
  {
    num:   '02',
    title: 'Diseño',
    desc:  'Construimos la arquitectura del sistema y definimos integraciones con sus herramientas actuales.',
  },
  {
    num:   '03',
    title: 'Implementación',
    desc:  'Desplegamos el sistema, lo probamos con datos reales y capacitamos a su equipo.',
  },
  {
    num:   '04',
    title: 'Operación',
    desc:  'Monitoreo continuo, mejoras iterativas y soporte técnico incluido sin costo adicional.',
  },
]

export default function SandanProceso() {
  return (
    <section id="proceso" className="relative py-24 px-4 overflow-hidden">

      {/* Fondo ligeramente diferenciado */}
      <div className="absolute inset-0 bg-void-800/30 pointer-events-none" />
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-14 text-center">
          <p className="text-[11px] font-mono font-medium text-[#3B82F6] tracking-widest uppercase mb-3">
            // proceso
          </p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-tight mb-4">
            De la necesidad al sistema{' '}
            <span className="text-neon-gradient">en semanas</span>
          </h2>
          <p className="text-zinc-400 max-w-md mx-auto">
            No meses. No proyectos eternos. Un método probado que entrega resultados rápido.
          </p>
        </div>

        {/* Pasos */}
        <div className="grid md:grid-cols-4 gap-6 relative">

          {/* Línea conectora (solo desktop) */}
          <div className="hidden md:block absolute top-7 left-[12.5%] right-[12.5%] h-px
                          bg-gradient-to-r from-transparent via-zinc-700 to-transparent
                          pointer-events-none" />

          {PASOS.map(({ num, title, desc }) => (
            <div key={num} className="flex flex-col items-center text-center relative">

              {/* Número */}
              <div className="w-14 h-14 rounded-full bg-void-900 border border-zinc-700
                              flex items-center justify-center mb-5 relative z-10
                              group-hover:border-[#2563EB]/50 transition-colors">
                <span className="font-mono text-sm font-600 text-[#3B82F6]">{num}</span>
              </div>

              <h3 className="text-base font-bold text-zinc-100 mb-2">{title}</h3>
              <p className="text-sm text-zinc-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        {/* Tagline inferior */}
        <div className="mt-14 text-center">
          <p className="text-xs font-mono text-zinc-600 inline-flex items-center gap-2">
            <span className="status-dot" />
            Tiempo promedio de implementación: 2 a 6 semanas según complejidad
          </p>
        </div>

      </div>
    </section>
  )
}
