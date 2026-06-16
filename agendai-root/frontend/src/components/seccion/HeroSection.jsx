import { useState, useEffect } from 'react'

const STATS = [
  { value: '98.4%', label: 'Eficiencia IA' },
  { value: '3.2s',  label: 'Tiempo respuesta' },
  { value: '24/7',  label: 'Disponibilidad' },
]

const TYPING_SEQUENCE = [
  'agenda tu cita automáticamente.',
  'nunca pierde un cliente.',
  'trabaja mientras duermes.',
]

export default function HeroSection() {
  const [typingIndex, setTypingIndex]   = useState(0)
  const [displayed,   setDisplayed]     = useState('')
  const [isDeleting,  setIsDeleting]    = useState(false)
  const [mounted,     setMounted]       = useState(false)

  useEffect(() => { setMounted(true) }, [])

  /* Typewriter effect */
  useEffect(() => {
    const current = TYPING_SEQUENCE[typingIndex]
    let timeout

    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60)
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2200)
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 30)
    } else {
      setIsDeleting(false)
      setTypingIndex((i) => (i + 1) % TYPING_SEQUENCE.length)
    }

    return () => clearTimeout(timeout)
  }, [displayed, isDeleting, typingIndex])

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden scanline-overlay">

      {/* ── Grid + glows de fondo ── */}
      <div className="absolute inset-0 bg-grid opacity-100 pointer-events-none" />
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(34,211,238,0.08) 0%, transparent 65%)' }}
      />
      <div
        className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(232,121,249,0.07) 0%, transparent 65%)' }}
      />

      {/* ── Contenido ── */}
      <div className={`relative z-10 max-w-5xl mx-auto text-center transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full
                        border border-neon-cyan/20 bg-neon-cyan/5 text-neon-cyan text-xs font-mono">
          <span className="status-dot" />
          Sistema activo · IA en línea
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.05] mb-4 text-balance">
          Tu negocio{' '}
          <span className="text-neon-gradient">agenda sola</span>
        </h1>

        <p className="text-xl md:text-2xl font-semibold text-neon-cyan mb-3">
          La IA responde en 3 segundos.
        </p>

        {/* Typewriter */}
        <p className="text-lg md:text-xl text-zinc-400 font-light mb-8 h-8">
          {displayed}
          <span className="inline-block w-0.5 h-5 bg-neon-cyan ml-0.5 animate-pulse align-middle" />
        </p>

        <p className="text-zinc-500 text-base max-w-xl mx-auto mb-12">
          AgendAI conecta tu negocio a WhatsApp y gestiona citas, confirmaciones y
          recordatorios sin que muevas un dedo.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <button className="btn-neon-cyan text-sm">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Empezar gratis
          </button>
          <button className="btn-ghost-neon text-sm">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Ver demo en vivo
          </button>
        </div>

        {/* Stats strip */}
        <div className="grid grid-cols-3 gap-6 max-w-lg mx-auto">
          {STATS.map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="text-2xl font-black font-mono text-neon-cyan">{value}</div>
              <div className="text-xs text-zinc-500 mt-0.5 font-mono">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-600">
        <span className="text-xs font-mono">scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-neon-cyan/50 to-transparent animate-pulse" />
      </div>
    </section>
  )
}
