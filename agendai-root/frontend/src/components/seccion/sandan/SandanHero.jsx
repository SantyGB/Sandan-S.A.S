// src/components/seccion/sandan/SandanHero.jsx
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function SandanHero() {
  const [mounted, setMounted] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80)
    return () => clearTimeout(t)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">

      {/* Fondo grid + glow */}
      <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />
      <div
        className="absolute top-1/2 right-0 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(37,99,235,0.07) 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(245,158,11,0.04) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-24 w-full
                      grid md:grid-cols-2 gap-12 items-center">

        {/* ── Texto izquierda ── */}
        <div className={`transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-8 rounded-full
                          border border-[#2563EB]/25 bg-[#2563EB]/8 text-[#3B82F6]
                          text-xs font-mono font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] animate-pulse inline-block" />
            Automatización empresarial
          </div>

          <h1 className="text-5xl md:text-6xl font-black tracking-tight leading-[1.06] mb-6">
            Sus procesos,{' '}
            <span className="text-neon-gradient">funcionando</span>
            <span className="block text-[#F59E0B]">solos.</span>
          </h1>

          <p className="text-zinc-400 text-lg leading-relaxed max-w-lg mb-10">
            Sandan diseña e implementa sistemas a medida que automatizan las operaciones
            más críticas de su empresa — desde la atención al cliente hasta la facturación.
          </p>

          <div className="flex flex-wrap gap-4">
            <a href="#servicios"
               className="inline-flex items-center gap-2 px-6 py-3 rounded-lg
                          bg-[#2563EB] hover:bg-[#3B82F6] text-white font-semibold text-sm
                          transition-all duration-200 hover:-translate-y-0.5 no-underline">
              Ver soluciones
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
            <a href="mailto:contacto@sandan.co"
               className="inline-flex items-center gap-2 px-6 py-3 rounded-lg
                          border border-zinc-700 text-zinc-300 hover:border-zinc-500 hover:text-zinc-100
                          font-medium text-sm transition-all duration-200 no-underline">
              Agendar llamada
            </a>
          </div>

          {/* Mini stats */}
          <div className="flex gap-8 mt-12 pt-8 border-t border-zinc-800/60">
            {[
              { n: '120+', label: 'Empresas' },
              { n: '40k+', label: 'Procesos integrados' },
              { n: '78%',  label: 'Menos trabajo manual' },
            ].map(({ n, label }) => (
              <div key={label}>
                <div className="text-2xl font-black font-mono text-zinc-100">{n}</div>
                <div className="text-xs text-zinc-500 font-mono mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Diagrama SVG derecha ── */}
        <div className={`hidden md:flex justify-center items-center
                         transition-all duration-700 delay-200
                         ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <svg viewBox="0 0 480 420" fill="none" xmlns="http://www.w3.org/2000/svg"
               className="w-full max-w-[480px]">
            <defs>
              <filter id="sd-glow">
                <feGaussianBlur stdDeviation="2" result="blur"/>
                <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
              </filter>
            </defs>

            {/* Líneas de conexión animadas */}
            {[
              { x2: 105, y2: 100, dur: '2s',   begin: '0s'   },
              { x2: 375, y2: 100, dur: '2.4s', begin: '0.6s' },
              { x2: 68,  y2: 230, dur: '1.8s', begin: '0.2s' },
              { x2: 412, y2: 230, dur: '2.2s', begin: '0.9s' },
              { x2: 240, y2: 348, dur: '2.6s', begin: '1.2s' },
            ].map(({ x2, y2, dur, begin }, i) => (
              <g key={i}>
                <line x1="240" y1="210" x2={x2} y2={y2}
                      stroke="rgba(37,99,235,0.2)" strokeWidth="1" strokeDasharray="6 4">
                  <animate attributeName="stroke-dashoffset" from="0" to="-20" dur={dur} repeatCount="indefinite"/>
                </line>
                {/* Paquete viajando */}
                <circle r="3" fill={i === 3 ? '#F59E0B' : '#3B82F6'} opacity="0.85">
                  <animateMotion dur={dur} repeatCount="indefinite" begin={begin}
                    path={`M240,210 L${x2},${y2}`}/>
                </circle>
              </g>
            ))}

            {/* Centro: HUB Sandan */}
            <circle cx="240" cy="210" r="55" fill="#111118" stroke="#2563EB" strokeWidth="1.5"/>
            <circle cx="240" cy="210" r="55" fill="none" stroke="rgba(37,99,235,0.15)" strokeWidth="14"/>
            <circle cx="240" cy="210" r="40" fill="none" stroke="rgba(37,99,235,0.08)"
                    strokeWidth="1" strokeDasharray="3 5">
              <animateTransform attributeName="transform" type="rotate"
                from="0 240 210" to="360 240 210" dur="25s" repeatCount="indefinite"/>
            </circle>
            <text x="240" y="206" textAnchor="middle"
                  fontFamily="Inter,sans-serif" fontSize="13" fontWeight="800"
                  fill="#F1F5F9" letterSpacing="-0.5">SANDAN</text>
            <text x="240" y="222" textAnchor="middle"
                  fontFamily="JetBrains Mono,monospace" fontSize="8"
                  fill="#64748B" letterSpacing="1">CORE</text>

            {/* Nodos satélite */}
            {[
              { cx: 105, cy: 100, label: 'Agendamiento', sub: 'Citas con IA',       dot: '#3B82F6', begin: '0s'   },
              { cx: 375, cy: 100, label: 'Chatbots',     sub: 'Atención 24/7',      dot: '#3B82F6', begin: '0.5s' },
              { cx: 68,  cy: 230, label: 'RPA',          sub: 'Procesos internos',  dot: '#F59E0B', begin: '0.3s' },
              { cx: 412, cy: 230, label: 'Integraciones',sub: 'APIs y sistemas',    dot: '#3B82F6', begin: '0.8s' },
              { cx: 240, cy: 348, label: 'Facturación',  sub: 'Gestión admin.',     dot: '#3B82F6', begin: '1.1s' },
            ].map(({ cx, cy, label, sub, dot, begin }) => (
              <g key={label} transform={`translate(${cx},${cy})`}>
                <rect x="-54" y="-30" width="108" height="58" rx="8"
                      fill="#111118" stroke="#1E293B" strokeWidth="1"/>
                {/* borde activo animado */}
                <rect x="-54" y="-30" width="108" height="58" rx="8"
                      fill="none" stroke="#2563EB" strokeWidth="0" opacity="0">
                  <animate attributeName="stroke-width" values="0;1;0" dur="3s" begin={begin} repeatCount="indefinite"/>
                  <animate attributeName="opacity"      values="0;0.6;0" dur="3s" begin={begin} repeatCount="indefinite"/>
                </rect>
                <text x="0" y="-5" textAnchor="middle"
                      fontFamily="Inter,sans-serif" fontSize="11" fontWeight="700" fill="#F1F5F9">
                  {label}
                </text>
                <text x="0" y="11" textAnchor="middle"
                      fontFamily="Inter,sans-serif" fontSize="9" fill="#64748B">
                  {sub}
                </text>
                <circle cx="-38" cy="-12" r="3" fill={dot}>
                  <animate attributeName="opacity" values="1;0.3;1" dur="2s" begin={begin} repeatCount="indefinite"/>
                </circle>
              </g>
            ))}

            {/* Anillo exterior decorativo */}
            <circle cx="240" cy="210" r="172" fill="none"
                    stroke="rgba(30,41,59,0.5)" strokeWidth="1" strokeDasharray="2 8"/>
          </svg>
        </div>

      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-600">
        <span className="text-xs font-mono">scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-[#2563EB]/50 to-transparent animate-pulse" />
      </div>
    </section>
  )
}
