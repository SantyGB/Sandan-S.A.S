// src/components/seccion/sandan/SandanServicios.jsx
import { useNavigate } from 'react-router-dom'

const SERVICIOS = [
  {
    id:    'agendamiento',
    tag:   '01 · Más usado',
    icon:  'calendar',
    name:  'Agendamiento de citas con IA',
    desc:  'Un agente de IA gestiona la agenda de su negocio por WhatsApp, web o llamada. Confirma, reagenda y cancela citas sin intervención humana.',
    href:  '/agendai',
    cta:   'Ver demo en vivo →',
    featured: true,
    color: 'blue',
  },
  {
    id:    'chatbots',
    tag:   '02',
    icon:  'chat',
    name:  'Chatbots y atención al cliente',
    desc:  'Responde preguntas frecuentes, califica leads y escala solo los casos complejos. Disponible 24/7 en WhatsApp, web e Instagram.',
    href:  '/chatbots',
    cta:   'Conocer más →',
    color: 'teal',
  },
  {
    id:    'rpa',
    tag:   '03',
    icon:  'gear',
    name:  'Automatización de procesos internos',
    desc:  'Elimine tareas repetitivas: reportes, notificaciones, actualizaciones de datos y envío de correos. Bots que trabajan mientras su equipo hace lo que importa.',
    href:  '/rpa',
    cta:   'Conocer más →',
    color: 'violet',
  },
  {
    id:    'integraciones',
    tag:   '04',
    icon:  'link',
    name:  'Integraciones entre sistemas',
    desc:  'Conectamos su CRM, ERP, contabilidad y canales de venta para que los datos fluyan solos. Sin exportar Excel, sin doble digitar.',
    href:  '/integraciones',
    cta:   'Conocer más →',
    color: 'amber',
  },
]

const ICON_BG = {
  blue:   'bg-zinc-950/70',
  teal:   'bg-zinc-950/70',
  violet: 'bg-zinc-950/70',
  amber:  'bg-zinc-950/70',
}
const LINK_COLORS = {
  blue:   'text-[#3B82F6]',
  teal:   'text-[#2DD4BF]',
  violet: 'text-[#A78BFA]',
  amber:  'text-[#FCD34D]',
}

function ServiceIcon({ type }) {
  const baseClass = 'h-6 w-6 stroke-current'

  switch (type) {
    case 'calendar':
      return (
        <svg className={baseClass} viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M16 3v4" />
          <path d="M8 3v4" />
          <path d="M3 11h18" />
        </svg>
      )
    case 'chat':
      return (
        <svg className={baseClass} viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.48 8.48 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7A8.38 8.38 0 014 11.5a8.5 8.5 0 018.5-8.5 8.5 8.5 0 018.5 8.5z" />
          <path d="M8 11h8" />
          <path d="M8 15h5" />
        </svg>
      )
    case 'gear':
      return (
        <svg className={baseClass} viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33h.09a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51h.09a1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82v.09a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
        </svg>
      )
    case 'link':
      return (
        <svg className={baseClass} viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 13a5 5 0 007.07 0l1.41-1.41a5 5 0 00-7.07-7.07L9 5.93" />
          <path d="M14 11a5 5 0 01-7.07 0L5.51 9.59a5 5 0 017.07-7.07L15 5.93" />
        </svg>
      )
    default:
      return null
  }
}

function ServiceCard({ servicio, onClick }) {
  const { tag, icon, name, desc, cta, featured, color } = servicio

  return (
    <div
      className={`group relative flex h-full flex-col rounded-[2rem] border border-zinc-800/60
                  bg-white/5 backdrop-blur-2xl p-7 transition-all duration-300
                  shadow-[0_24px_80px_rgba(0,0,0,0.25)] hover:-translate-y-1 cursor-pointer
                  ${featured ? 'ring-1 ring-[#2563EB]/15' : ''}`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between gap-4 mb-5">
        <div className={`flex h-14 w-14 items-center justify-center rounded-3xl text-zinc-100 ${ICON_BG[color]}`}>
          <ServiceIcon type={icon} />
        </div>
        <span className={`text-[11px] font-mono uppercase tracking-[0.35em] ${featured ? 'text-[#60A5FA]' : 'text-zinc-400'}`}>
          {tag}
        </span>
      </div>

      <div className="flex flex-col flex-1">
        <h3 className="text-xl font-black text-zinc-100 mb-4 leading-snug">{name}</h3>
        <p className="text-sm leading-relaxed text-zinc-400">{desc}</p>
      </div>

      <div className="mt-8 pt-5 border-t border-zinc-800/60 flex items-center justify-between gap-4">
        <span className={`text-sm font-semibold ${LINK_COLORS[color]}`}>
          {cta}
        </span>
        <div className={`flex h-10 w-10 items-center justify-center rounded-3xl ${ICON_BG[color]}`}>
          <span className="text-lg">→</span>
        </div>
      </div>
    </div>
  )
}

export default function SandanServicios() {
  const navigate = useNavigate()

  function handleClick(href) {
    if (href.startsWith('/')) navigate(href)
    else window.location.href = href
  }

  return (
    <section id="servicios" className="relative py-24 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-12">
          <p className="text-[11px] font-mono font-medium text-[#3B82F6] tracking-widest uppercase mb-3">
            // soluciones
          </p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-tight mb-4">
            Automatización para cada{' '}
            <span className="text-neon-gradient">área de su empresa</span>
          </h2>
          <p className="text-zinc-400 max-w-2xl">
            Cada producto resuelve un problema real de operación, no agrega tecnología por agregarla.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {SERVICIOS.map(s => (
            <ServiceCard key={s.id} servicio={s} onClick={() => handleClick(s.href)} />
          ))}
        </div>
      </div>
    </section>
  )
}
