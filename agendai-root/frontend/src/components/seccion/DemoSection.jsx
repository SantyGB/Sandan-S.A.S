import { useState, useEffect, useRef } from 'react'

const SECTORS = [
  { id: 'mecanica', name: 'Mecánica', icon: 'wrench', color: 'amber' },
  { id: 'medico',   name: 'Médico',   icon: 'stethoscope', color: 'cyan' },
  { id: 'estetica', name: 'Estética', icon: 'scissors',    color: 'fuchsia' },
]

const CONVERSATIONS = {
  mecanica: [
    { role: 'client', text: 'Hola! necesito revisión de frenos para mañana' },
    { role: 'ai',     text: 'Claro! 🔧 Tenemos disponibilidad mañana a las 9:00 AM y 2:00 PM. ¿Cuál prefieres?' },
    { role: 'client', text: '9am perfecto' },
    { role: 'ai',     text: '✅ Cita confirmada para mañana 9:00 AM — Revisión de frenos. Te envío la ubicación 📍' },
  ],
  medico: [
    { role: 'client', text: 'Buenas, quisiera consulta con el Dr. García' },
    { role: 'ai',     text: '¡Hola! 👋 El Dr. García tiene disponibilidad el jueves 15 a las 10:30 AM o viernes 16 a las 4:00 PM.' },
    { role: 'client', text: 'Jueves mejor' },
    { role: 'ai',     text: '✅ Cita agendada — Jueves 15, 10:30 AM con Dr. García. Recibirás recordatorio 24h antes 🔔' },
  ],
  estetica: [
    { role: 'client', text: 'Hola! quiero corte + tinte para el sábado' },
    { role: 'ai',     text: '¡Perfecto! ✨ Corte + tinte dura ~2.5h. Tenemos el sábado a las 11:00 AM con Laura o 3:00 PM con Ana.' },
    { role: 'client', text: 'Con Laura a las 11' },
    { role: 'ai',     text: '✅ Reservado — Sábado 11:00 AM, Laura. Corte + tinte. Depósito del 20% para confirmar 💳' },
  ],
}

const SCHEDULE = {
  mecanica: [
    { time: '09:00', name: 'Carlos Ruiz',   service: 'Frenos',        status: 'confirmed' },
    { time: '11:00', name: 'María López',   service: 'Cambio aceite', status: 'confirmed' },
    { time: '14:00', name: 'Juan Pérez',    service: 'Alineación',    status: 'pending'   },
    { time: '16:30', name: 'Sara Gómez',    service: 'Diagnóstico',   status: 'confirmed' },
  ],
  medico: [
    { time: '10:30', name: 'Ana Torres',    service: 'Consulta gral.', status: 'confirmed' },
    { time: '12:00', name: 'Luis Martín',   service: 'Seguimiento',    status: 'confirmed' },
    { time: '15:00', name: 'Elena Vásquez', service: 'Examen',         status: 'pending'   },
    { time: '17:00', name: 'Pedro Sanz',    service: 'Consulta gral.', status: 'confirmed' },
  ],
  estetica: [
    { time: '11:00', name: 'Laura M.',    service: 'Corte + tinte', status: 'confirmed' },
    { time: '13:30', name: 'Sofía R.',    service: 'Manicure',      status: 'confirmed' },
    { time: '15:00', name: 'Diego A.',    service: 'Barba',         status: 'pending'   },
    { time: '17:00', name: 'Valeria N.', service: 'Peinado',        status: 'confirmed' },
  ],
}

const STATUS_STYLES = {
  confirmed: { dot: 'bg-neon-lime',  text: 'text-neon-lime',  label: 'Confirmado' },
  pending:   { dot: 'bg-neon-amber', text: 'text-neon-amber', label: 'Pendiente'  },
}

const COLOR_MAP = {
  cyan:    { tab: 'border-neon-cyan    text-neon-cyan',    glow: 'shadow-[0_0_30px_rgba(34,211,238,0.15)]'  },
  fuchsia: { tab: 'border-neon-fuchsia text-neon-fuchsia', glow: 'shadow-[0_0_30px_rgba(232,121,249,0.15)]' },
  amber:   { tab: 'border-neon-amber   text-neon-amber',   glow: 'shadow-[0_0_30px_rgba(251,191,36,0.15)]'  },
}

function SectorIcon({ type }) {
  const baseClass = 'h-4 w-4 flex-shrink-0'
  switch (type) {
    case 'wrench':
      return (
        <svg className={baseClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.7 4.3a1 1 0 0 1 1.4 0l2.6 2.6a1 1 0 0 1 0 1.4l-4.3 4.3-4.4-4.3 2.7-2.7a1 1 0 0 1 1.6 0z" />
          <path d="M6 18.2l5.2-5.2 2.1 2.1L8 20.3a1 1 0 0 1-1.4 0l-1.4-1.4a1 1 0 0 1 0-1.4z" />
          <path d="M12.5 11.5l-3.1 3.1" />
        </svg>
      )
    case 'stethoscope':
      return (
        <svg className={baseClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 5a4 4 0 0 1 8 0v6a4 4 0 0 1-8 0V5" />
          <path d="M8 11h8" />
          <path d="M10 19a2 2 0 1 1-4 0 2 2 0 0 1 4 0z" />
          <path d="M18 17v4" />
          <path d="M21 20h-6" />
        </svg>
      )
    case 'scissors':
      return (
        <svg className={baseClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="6" cy="6" r="3" />
          <circle cx="18" cy="6" r="3" />
          <path d="M8.5 8.5l7 7" />
          <path d="M2.5 15.5l7-7" />
          <circle cx="18" cy="18" r="3" />
          <path d="M15.5 15.5l-7 7" />
        </svg>
      )
    default:
      return null
  }
}

function ChatBubble({ msg, visible }) {
  if (!visible) return null
  return (
    <div className={`flex flex-shrink-0 ${msg.role === 'client' ? 'justify-end' : 'justify-start'}
                     animate-[fadeSlideIn_.35s_ease_forwards]`}>
      <div
        className="max-w-[82%] px-3 py-2 rounded-xl text-xs leading-relaxed text-zinc-100"
        style={{
          background:   msg.role === 'client' ? '#005c4b' : '#1f2c34',
          borderRadius: msg.role === 'client' ? '12px 2px 12px 12px' : '2px 12px 12px 12px',
        }}
      >
        {msg.role === 'ai' && (
          <div className="text-neon-cyan text-[9px] font-mono mb-1">🤖 AgendAI</div>
        )}
        {msg.text}
        <div className={`text-[10px] mt-1 text-right ${msg.role === 'client' ? 'text-emerald-300/60' : 'text-zinc-500'}`}>
          {msg.role === 'ai' ? '✓✓ ' : ''}{new Date().toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  )
}

function TypingIndicator({ visible }) {
  if (!visible) return null
  return (
    <div className="flex flex-shrink-0 justify-start animate-[fadeSlideIn_.2s_ease_forwards]">
      <div className="px-3 py-2.5 rounded-xl flex gap-1 items-center" style={{ background: '#1f2c34', borderRadius: '2px 12px 12px 12px' }}>
        {[0, 1, 2].map(i => (
          <span key={i} className="w-1.5 h-1.5 rounded-full bg-zinc-400 block animate-bounce"
                style={{ animationDelay: `${i * 0.18}s` }} />
        ))}
      </div>
    </div>
  )
}

export default function DemoSection() {
  const [activeSector, setActiveSector] = useState('mecanica')
  const [visibleMsgs,  setVisibleMsgs]  = useState([])
  const [showTyping,   setShowTyping]    = useState(false)
  const [newCitaIndex, setNewCitaIndex]  = useState(null)
  const timerRef  = useRef([])
  const chatRef   = useRef(null)

  const sectorCfg = SECTORS.find(s => s.id === activeSector)
  const messages  = CONVERSATIONS[activeSector]
  const schedule  = SCHEDULE[activeSector]

  function clearAll() { timerRef.current.forEach(clearTimeout); timerRef.current = [] }

  // Auto-scroll al fondo cada vez que aparece un mensaje o el typing
  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight
    }
  }, [visibleMsgs, showTyping])

  async function playConversation(sector) {
    clearAll()
    setVisibleMsgs([])
    setShowTyping(false)
    setNewCitaIndex(null)

    const msgs = CONVERSATIONS[sector]
    for (let i = 0; i < msgs.length; i++) {
      const m = msgs[i]
      await new Promise(res => { const t = setTimeout(res, i === 0 ? 400 : 700); timerRef.current.push(t) })

      if (m.role === 'ai') {
        setShowTyping(true)
        await new Promise(res => { const t = setTimeout(res, 1100); timerRef.current.push(t) })
        setShowTyping(false)
      }

      setVisibleMsgs(prev => [...prev, i])

      if (m.role === 'ai' && i === msgs.length - 1) {
        const t  = setTimeout(() => setNewCitaIndex(0), 400)
        const t2 = setTimeout(() => setNewCitaIndex(null), 3800)
        timerRef.current.push(t, t2)
      }
    }
  }

  useEffect(() => { playConversation(activeSector); return clearAll }, [activeSector])

  function handleSectorChange(id) {
    if (id === activeSector) playConversation(id)
    else setActiveSector(id)
  }

  return (
    <section id="demo" className="relative py-24 px-4 overflow-hidden">
      <style>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0);   }
        }
      `}</style>

      <div className="absolute inset-0 bg-grid opacity-60 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none"
           style={{ background: 'radial-gradient(ellipse, rgba(232,121,249,0.06) 0%, transparent 70%)' }} />

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="badge-neon mb-4">// demo interactiva</div>
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Míralo en{' '}
            <span className="text-neon-gradient">acción real</span>
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto">
            Selecciona un sector y observa cómo la IA gestiona la conversación completa.
          </p>
        </div>

        {/* Sector tabs */}
        <div className="flex justify-center gap-3 mb-10">
          {SECTORS.map(({ id, name, icon, color }) => (
            <button key={id} onClick={() => handleSectorChange(id)}
              className={`px-5 py-2 rounded-lg text-sm font-mono font-medium transition-all duration-200 border flex items-center gap-2
                ${activeSector === id
                  ? `${COLOR_MAP[color].tab} bg-neon-cyan/5 border-current`
                  : 'border-zinc-700 text-zinc-500 hover:border-zinc-500 hover:text-zinc-300'
                }`}>
              <SectorIcon type={icon} />
              {name}
            </button>
          ))}
        </div>

        {/* Demo grid */}
        <div className="grid md:grid-cols-[1fr_1.4fr] gap-6 items-start">

          {/* ── Phone mockup — altura FIJA 520px ── */}
          <div className="flex justify-center">
            <div
              className={`relative w-72 rounded-[36px] border-4 border-zinc-800 overflow-hidden
                          transition-all duration-500 flex flex-col ${COLOR_MAP[sectorCfg.color].glow}`}
              style={{ background: '#111b21', height: '520px' }}
            >
              {/* Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-zinc-900 rounded-b-2xl z-20 flex-shrink-0" />

              {/* WhatsApp header — altura fija */}
              <div className="px-4 pt-8 pb-3 flex items-center gap-3 flex-shrink-0" style={{ background: '#1f2c34' }}>
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-neon-cyan to-neon-fuchsia
                                flex items-center justify-center text-void-900 text-sm font-bold flex-shrink-0">
                  AI
                </div>
                <div>
                  <div className="text-white text-sm font-semibold leading-tight">AgendAI Bot</div>
                  <div className="text-emerald-400 text-xs flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                    en línea
                  </div>
                </div>
                <button onClick={() => playConversation(activeSector)} title="Repetir demo"
                  className="ml-auto text-zinc-500 hover:text-neon-cyan transition-colors text-base font-mono leading-none">
                  ↺
                </button>
              </div>

              {/*
                Área de mensajes: flex 1 1 0 + minHeight 0 + overflow-y-auto.
                - "1 1 0" (en vez de flex-1) fuerza la base a 0 para que el contenedor
                  nunca crezca más allá de los píxeles que le sobran al padre de 520px.
                - minHeight: 0 es imprescindible: sin él, flexbox permite que el hijo
                  supere la altura del padre aunque éste tenga altura fija.
              */}
              <div
                ref={chatRef}
                className="flex flex-col gap-2 overflow-y-auto px-3 py-3 scroll-smooth"
                style={{ background: '#0b141a', flex: '1 1 0', minHeight: 0 }}
              >
                {messages.map((msg, i) => (
                  <ChatBubble key={`${activeSector}-${i}`} msg={msg} visible={visibleMsgs.includes(i)} />
                ))}
                <TypingIndicator visible={showTyping} />
              </div>

              {/* Input bar — altura fija, pegada abajo */}
              <div className="px-3 py-2 flex items-center gap-2 flex-shrink-0" style={{ background: '#1f2c34' }}>
                <div className="flex-1 bg-void-800 rounded-full px-3 py-1.5 text-zinc-500 text-xs">
                  Escribe un mensaje…
                </div>
                <div className="w-8 h-8 rounded-full bg-neon-cyan/20 flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-neon-cyan" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M2 21l21-9L2 3v7l15 2-15 2v7z"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* ── Admin panel — misma altura fija 520px ── */}
          <div className="glass-card rounded-2xl overflow-hidden flex flex-col" style={{ height: '520px' }}>

            {/* Header — fijo */}
            <div className="px-5 py-4 border-b border-zinc-800/60 flex items-center justify-between flex-shrink-0">
              <div>
                <h3 className="text-sm font-semibold text-zinc-100">Panel de control</h3>
                <p className="text-xs text-zinc-500 font-mono mt-0.5">citas del día · tiempo real</p>
              </div>
              <div className="flex items-center gap-2 text-xs text-neon-lime font-mono">
                <span className="status-dot animate-pulse" />
                IA activa
              </div>
            </div>

            {/* Métricas — fijas */}
            <div className="grid grid-cols-3 divide-x divide-zinc-800/60 border-b border-zinc-800/60 flex-shrink-0">
              {[
                { n: schedule.length,                                       label: 'Citas hoy'     },
                { n: schedule.filter(a => a.status === 'confirmed').length, label: 'Confirmadas'   },
                { n: '98.4%',                                               label: 'Eficiencia IA' },
              ].map(({ n, label }) => (
                <div key={label} className="px-5 py-4 text-center">
                  <div className="text-xl font-black font-mono text-neon-cyan">{n}</div>
                  <div className="text-xs text-zinc-500 mt-0.5">{label}</div>
                </div>
              ))}
            </div>

            {/* Cabecera tabla — fija */}
            <div className="grid grid-cols-[60px_1fr_1fr_90px] px-5 py-2 flex-shrink-0
                            text-xs font-mono text-zinc-600 uppercase tracking-wider border-b border-zinc-800/40">
              <span>Hora</span><span>Cliente</span><span>Servicio</span>
              <span className="text-right">Estado</span>
            </div>

            {/* Filas agenda — scroll interno, ocupa el espacio restante */}
            <div className="divide-y divide-zinc-800/40 overflow-y-auto" style={{ flex: '1 1 0', minHeight: 0 }}>
              {schedule.map(({ time, name, service, status }, idx) => {
                const st            = STATUS_STYLES[status]
                const isHighlighted = idx === newCitaIndex
                return (
                  <div key={time}
                    className={`grid grid-cols-[60px_1fr_1fr_90px] px-5 py-3 items-center
                                transition-all duration-500
                                ${isHighlighted
                                  ? 'bg-neon-cyan/8 border-l-2 border-l-neon-cyan'
                                  : 'hover:bg-neon-cyan/3 border-l-2 border-l-transparent'
                                }`}>
                    <span className={`text-sm font-mono font-semibold
                                     ${isHighlighted ? 'text-neon-cyan' : 'text-zinc-300'}`}>
                      {time}
                    </span>
                    <span className={`text-sm truncate pr-2
                                     ${isHighlighted ? 'text-neon-cyan font-semibold' : 'text-zinc-200'}`}>
                      {name}
                      {isHighlighted && (
                        <span className="ml-1.5 text-[9px] px-1.5 py-0.5 rounded font-mono
                                         bg-neon-cyan/15 text-neon-cyan border border-neon-cyan/30">
                          nueva
                        </span>
                      )}
                    </span>
                    <span className="text-xs text-zinc-500 truncate">{service}</span>
                    <div className={`flex items-center gap-1.5 justify-end text-xs font-mono ${st.text}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
                      {st.label}
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Footer — fijo */}
            <div className="px-5 py-3 border-t border-zinc-800/60 flex items-center justify-between flex-shrink-0">
              <span className="text-xs text-zinc-600 font-mono">Actualizado hace 2s</span>
              <button className="text-xs text-neon-cyan hover:text-neon-fuchsia transition-colors font-mono">
                Ver todas las citas →
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}