import { useState, useEffect, useRef } from 'react'

const INITIAL_CITAS = [
  { id: 'C-001', time: '09:00', date: 'Hoy',    name: 'Carlos Ruiz',   service: 'Revisión frenos',  canal: 'WhatsApp', status: 'confirmed', isNew: false },
  { id: 'C-002', time: '11:00', date: 'Hoy',    name: 'María López',   service: 'Cambio de aceite', canal: 'WhatsApp', status: 'confirmed', isNew: false },
  { id: 'C-003', time: '14:00', date: 'Hoy',    name: 'Juan Pérez',    service: 'Alineación',       canal: 'WhatsApp', status: 'pending',   isNew: false },
  { id: 'C-004', time: '16:30', date: 'Hoy',    name: 'Sara Gómez',    service: 'Diagnóstico OBD',  canal: 'WhatsApp', status: 'confirmed', isNew: false },
  { id: 'C-005', time: '09:30', date: 'Mañana', name: 'Elena Vásquez', service: 'Cambio pastillas', canal: 'WhatsApp', status: 'confirmed', isNew: false },
  { id: 'C-006', time: '12:00', date: 'Mañana', name: 'Pedro Sanz',    service: 'Revisión general', canal: 'WhatsApp', status: 'pending',   isNew: false },
]

const NAV_ITEMS = [
  { icon: '◈', label: 'Dashboard', active: true  },
  { icon: '◷', label: 'Citas',     active: false },
  { icon: '◉', label: 'Clientes',  active: false },
  { icon: '◎', label: 'Mensajes',  active: false },
  { icon: '◌', label: 'Ajustes',   active: false },
]

const STATUS_CFG = {
  confirmed: { color: 'text-neon-lime',  bg: 'bg-neon-lime/10',  dot: 'bg-neon-lime',  label: 'Confirmado' },
  pending:   { color: 'text-yellow-400', bg: 'bg-yellow-400/10', dot: 'bg-yellow-400', label: 'Pendiente'  },
}

const METRIC_COLORS = {
  cyan:    'text-neon-cyan',
  lime:    'text-neon-lime',
  fuchsia: 'text-neon-fuchsia',
  amber:   'text-neon-amber',
}

export default function GestionCitasSection() {
  const [citas,      setCitas]      = useState(INITIAL_CITAS)
  const [filterDate, setFilterDate] = useState('Todas')
  const [search,     setSearch]     = useState('')
  const [adding,     setAdding]     = useState(false)
  const [added,      setAdded]      = useState(false)
  const [citaCount,  setCitaCount]  = useState(23)
  const [syncSecs,   setSyncSecs]   = useState(2)
  const syncRef = useRef(null)

  useEffect(() => {
    syncRef.current = setInterval(() => setSyncSecs(s => s + 1), 1000)
    return () => clearInterval(syncRef.current)
  }, [])

  const metrics = [
    { value: citaCount.toString(), label: 'Citas hoy',      delta: '+3',    up: true, color: 'cyan'    },
    { value: '98.4%',              label: 'Eficiencia IA',  delta: '+0.2%', up: true, color: 'lime'    },
    { value: '3.2s',               label: 'Resp. promedio', delta: '-0.4s', up: true, color: 'fuchsia' },
    { value: '0',                  label: 'Sin responder',  delta: '−2',    up: true, color: 'amber'   },
  ]

  const filtered = citas.filter(c => {
    const matchDate   = filterDate === 'Todas' || c.date === filterDate
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) ||
                        c.service.toLowerCase().includes(search.toLowerCase())
    return matchDate && matchSearch
  })

  function handleNuevaCita() {
    if (adding || added) return
    setAdding(true)
    setTimeout(() => {
      setCitas(prev => {
        const next = [...prev]
        next.splice(1, 0, {
          id: 'C-007', time: '10:00', date: 'Hoy',
          name: 'Alejandro Silva', service: 'Rev. frenos',
          canal: 'WhatsApp', status: 'confirmed', isNew: true,
        })
        return next
      })
      setCitaCount(24)
      setSyncSecs(0)
      setAdding(false)
      setAdded(true)
      setTimeout(() => {
        setCitas(prev => prev.map(c => ({ ...c, isNew: false })))
        setAdded(false)
      }, 4000)
    }, 1200)
  }

  return (
    <section id="gestion" className="relative py-24 px-4 overflow-hidden">

      <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="badge-neon mb-4">// panel de gestión</div>
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Control{' '}
            <span className="text-neon-gradient">total</span>
            {' '}en tiempo real
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto">
            Una sola consola para ver, editar y analizar todas las citas gestionadas por IA.
          </p>
        </div>

        {/* Dashboard shell — altura FIJA de 560px */}
        <div
          className="glass-card rounded-2xl overflow-hidden border border-zinc-800/60"
          style={{ height: '560px' }}
        >
          <div className="flex h-full">

            {/* ── Sidebar — altura completa, sin scroll ── */}
            <aside className="hidden md:flex flex-col w-52 bg-void-950 border-r border-zinc-800/60 shrink-0 h-full">
              <div className="px-5 py-5 border-b border-zinc-800/60 flex-shrink-0">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-neon-cyan to-neon-fuchsia
                                  flex items-center justify-center text-void-900 text-xs font-black">A</div>
                  <span className="font-bold text-sm text-zinc-100">AgendAI</span>
                </div>
              </div>

              <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto" style={{ minHeight: 0 }}>
                {NAV_ITEMS.map(({ icon, label, active }) => (
                  <button key={label}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm
                                transition-all duration-150 text-left
                      ${active
                        ? 'bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/20'
                        : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/40'
                      }`}>
                    <span className="text-base leading-none">{icon}</span>
                    {label}
                  </button>
                ))}
              </nav>

              <div className="px-4 py-4 border-t border-zinc-800/60 flex-shrink-0">
                <div className="flex items-center gap-2 text-xs font-mono">
                  <span className="status-dot" />
                  <span className="text-zinc-400">IA activa</span>
                </div>
                <div className="mt-2 w-full bg-void-800 rounded-full h-1">
                  <div className="h-1 rounded-full bg-gradient-to-r from-neon-cyan to-neon-fuchsia w-[84%]" />
                </div>
                <div className="text-[10px] text-zinc-600 font-mono mt-1">carga: 84%</div>
              </div>
            </aside>

            {/* ── Main content — flex-col, altura completa ── */}
            <div className="flex-1 min-w-0 flex flex-col h-full">

              {/* Top bar — fijo */}
              <div className="px-5 py-4 border-b border-zinc-800/60 flex items-center justify-between flex-shrink-0">
                <div>
                  <h3 className="text-sm font-semibold text-zinc-100">Dashboard</h3>
                  <p className="text-xs text-zinc-500 font-mono">
                    Lunes · {new Date().toLocaleDateString('es', { day: 'numeric', month: 'long' })}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={handleNuevaCita}
                    className={`px-4 py-1.5 rounded-lg text-xs font-mono font-semibold border transition-all duration-300
                      ${added
                        ? 'border-neon-lime/40 text-neon-lime bg-neon-lime/10'
                        : adding
                        ? 'border-zinc-700 text-zinc-600 bg-zinc-800/40 cursor-wait'
                        : 'border-neon-cyan/40 text-neon-cyan bg-neon-cyan/10 hover:bg-neon-cyan/20 cursor-pointer'
                      }`}>
                    {added ? '✓ Cita añadida' : adding ? '⏳ agendando…' : '+ Nueva cita'}
                  </button>
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-neon-cyan to-neon-fuchsia
                                  flex items-center justify-center text-[10px] font-bold text-void-900 flex-shrink-0">AD</div>
                </div>
              </div>

              {/* Metrics — fijos */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-800/40 flex-shrink-0">
                {metrics.map(({ value, label, delta, up, color }) => (
                  <div key={label} className="bg-void-900 px-5 py-4">
                    <div className={`text-2xl font-black font-mono transition-all duration-500 ${METRIC_COLORS[color]}`}>
                      {value}
                    </div>
                    <div className="text-xs text-zinc-500 mt-0.5">{label}</div>
                    <div className={`text-xs font-mono mt-1 ${up ? 'text-neon-lime' : 'text-red-400'}`}>
                      {up ? '↑' : '↓'} {delta}
                    </div>
                  </div>
                ))}
              </div>

              {/* Filter + search — fijos */}
              <div className="px-5 py-3 border-b border-zinc-800/60 flex flex-wrap items-center gap-3 flex-shrink-0">
                <div className="flex gap-2">
                  {['Todas', 'Hoy', 'Mañana'].map(d => (
                    <button key={d} onClick={() => setFilterDate(d)}
                      className={`px-3 py-1 rounded-md text-xs font-mono transition-all duration-150
                        ${filterDate === d
                          ? 'bg-neon-cyan/15 text-neon-cyan border border-neon-cyan/30'
                          : 'text-zinc-500 hover:text-zinc-300 border border-transparent'
                        }`}>
                      {d}
                    </button>
                  ))}
                </div>
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Buscar cliente o servicio…"
                  className="ml-auto bg-void-800 border border-zinc-700/60 rounded-lg px-3 py-1.5
                             text-xs text-zinc-300 placeholder-zinc-600 focus:outline-none
                             focus:border-neon-cyan/40 transition-colors w-48 font-mono"
                />
              </div>

              {/* Cabecera tabla — fija */}
              <div className="flex-shrink-0 border-b border-zinc-800/60">
                <table className="w-full text-sm">
                  <thead>
                    <tr>
                      {['ID', 'Hora', 'Fecha', 'Cliente', 'Servicio', 'Canal', 'Estado'].map(h => (
                        <th key={h} className="px-4 py-3 text-left text-xs font-mono text-zinc-600 uppercase tracking-wider">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                </table>
              </div>

              {/* Filas tabla — scroll interno, ocupa el espacio restante */}
              <div className="flex-1 overflow-y-auto" style={{ minHeight: 0 }}>
                <table className="w-full text-sm">
                  <tbody className="divide-y divide-zinc-800/40">
                    {filtered.map(({ id, time, date, name, service, canal, status, isNew }) => {
                      const st = STATUS_CFG[status]
                      return (
                        <tr key={id}
                          className={`transition-all duration-500 group
                            ${isNew
                              ? 'bg-neon-cyan/8 border-l-2 border-l-neon-cyan'
                              : 'hover:bg-neon-cyan/3 border-l-2 border-l-transparent'
                            }`}>
                          <td className="px-4 py-3 font-mono text-xs text-zinc-600">{id}</td>
                          <td className="px-4 py-3 font-mono text-sm font-semibold text-zinc-300">{time}</td>
                          <td className="px-4 py-3 text-xs text-zinc-500">{date}</td>
                          <td className="px-4 py-3 text-sm font-medium">
                            <span className={isNew ? 'text-neon-cyan font-bold' : 'text-zinc-200'}>
                              {name}
                            </span>
                            {isNew && (
                              <span className="ml-2 text-[9px] font-mono px-1.5 py-0.5 rounded
                                             bg-neon-cyan/15 text-neon-cyan border border-neon-cyan/30">
                                nueva
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-xs text-zinc-400">{service}</td>
                          <td className="px-4 py-3">
                            <span className="inline-flex items-center gap-1 text-xs text-emerald-400 font-mono">
                              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                              </svg>
                              {canal}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full
                                            text-xs font-mono ${st.color} ${st.bg}`}>
                              <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
                              {st.label}
                            </span>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>

                {filtered.length === 0 && (
                  <div className="text-center py-12 text-zinc-600 font-mono text-sm">
                    Sin resultados para "{search}"
                  </div>
                )}
              </div>

              {/* Footer — fijo */}
              <div className="px-5 py-3 border-t border-zinc-800/60 flex items-center justify-between flex-shrink-0">
                <span className="text-xs text-zinc-600 font-mono">{filtered.length} citas encontradas</span>
                <span className="text-xs text-neon-lime font-mono flex items-center gap-1.5">
                  <span className="status-dot" />
                  Sincronizado · hace {syncSecs}s
                </span>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  )
}