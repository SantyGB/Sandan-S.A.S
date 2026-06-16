import React, { useState, useEffect, useRef } from 'react';

// ─── Typewriter hook ─────────────────────────────────────────────────────────

function useTypewriter(text, speed = 38, active = false) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!active) { setDisplayed(''); setDone(false); return; }
    setDisplayed('');
    setDone(false);
    let i = 0;
    const timer = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) { clearInterval(timer); setDone(true); }
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed, active]);

  return { displayed, done };
}

// ─── Duración de cada escena (ms) ───────────────────────────────────────────

const SCENES = [
  { label: 'Cliente escribe',     duration: 5500 },
  { label: 'IA procesando',       duration: 4000 },
  { label: 'Respuesta automática', duration: 4500 },
  { label: 'Cliente confirma',    duration: 3800 },
  { label: 'Dashboard en vivo',   duration: 4500 },
];

// ─── Escena 1: WhatsApp ──────────────────────────────────────────────────────

function SceneWhatsapp({ active }) {
  const msg = 'Hola, necesito revisión de frenos urgente para mañana, ¿tienen disponibilidad?';
  const { displayed, done } = useTypewriter(msg, 36, active);
  const [showTick, setShowTick] = useState(false);
  const [showTyping, setShowTyping] = useState(false);

  useEffect(() => {
    if (!active) { setShowTick(false); setShowTyping(false); return; }
    const t1 = setTimeout(() => setShowTyping(true), 500);
    const t2 = setTimeout(() => setShowTyping(false), 1400);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [active]);

  useEffect(() => {
    if (done) { const t = setTimeout(() => setShowTick(true), 400); return () => clearTimeout(t); }
    setShowTick(false);
  }, [done]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ background: '#075E54', padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ width: 44, height: 44, borderRadius: '50%', background: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>🚗</div>
        <div>
          <div style={{ color: '#fff', fontWeight: 700, fontSize: 15 }}>Taller AutoFix</div>
          <div style={{ color: '#B2DFDB', fontSize: 13 }}>🟢 en línea</div>
        </div>
        <div style={{ marginLeft: 'auto', color: '#B2DFDB', fontSize: 14 }}>📞 ⋮</div>
      </div>

      <div style={{ flex: 1, background: '#0a0a0f', padding: '18px 14px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
        <div style={{ alignSelf: 'flex-start', background: '#111118', borderRadius: '0 14px 14px 14px', padding: '14px 18px', maxWidth: '90%', border: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ color: '#ccc', fontSize: 15, lineHeight: 1.7 }}>Buenos días! ¿Cuál es su horario?</div>
          <div style={{ color: '#666', fontSize: 12, textAlign: 'right', marginTop: 6 }}>09:12 ✓✓</div>
        </div>

        {active && showTyping && (
          <div style={{ alignSelf: 'flex-end', background: '#111118', borderRadius: 10, padding: '8px 15px', display: 'flex', gap: 7, alignItems: 'center' }}>
            {[0, 1, 2].map(i => (
              <div key={i} style={{ width: 7, height: 7, borderRadius: '50%', background: '#22d3ee', animation: `agendai-bounce 1.1s ${i * 0.18}s infinite` }} />
            ))}
          </div>
        )}

        {active && displayed && (
          <div style={{ alignSelf: 'flex-end', background: '#005C4B', borderRadius: '14px 0 14px 14px', padding: '14px 18px', maxWidth: '92%', boxShadow: '0 2px 14px rgba(0,0,0,0.35)' }}>
            <div style={{ color: '#e8e8e8', fontSize: 15, lineHeight: 1.75 }}>
              {displayed}{!done && <span style={{ color: '#25D366', animation: 'agendai-blink 0.8s infinite' }}>|</span>}
            </div>
            {done && (
              <div style={{ color: '#B2DFDB', fontSize: 12, textAlign: 'right', marginTop: 8 }}>
                09:14 {showTick ? '✓✓' : '✓'}
              </div>
            )}
          </div>
        )}
      </div>

      <div style={{ background: '#1a1a24', padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 12, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ flex: 1, background: '#111118', borderRadius: 24, padding: '12px 18px', color: '#999', fontSize: 14 }}>Escribe un mensaje</div>
        <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🎤</div>
      </div>
    </div>
  );
}

// ─── Escena 2: IA procesando ─────────────────────────────────────────────────

function SceneAI({ active }) {
  const [step, setStep] = useState(0);
  const checks = [
    { label: 'Analizando intención…', detail: '"revisión de frenos"',       color: '#22d3ee' },
    { label: 'Urgencia detectada',    detail: 'mañana → prioridad alta',    color: '#e879f9' },
    { label: 'Consultando agenda…',   detail: 'taller_autofix_db',          color: '#fbbf24' },
    { label: 'Horario encontrado',    detail: 'Mañana 09:30 AM — 1h libre', color: '#a3e635' },
  ];

  useEffect(() => {
    if (!active) { setStep(0); return; }
    setStep(0);
    const timers = [700, 1500, 2300, 3100].map((delay, i) =>
      setTimeout(() => setStep(s => Math.max(s, i + 1)), delay)
    );
    return () => timers.forEach(clearTimeout);
  }, [active]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: 20, gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ width: 46, height: 46, borderRadius: 14, background: 'linear-gradient(135deg,#e879f9,#8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>🧠</div>
        <div>
          <div style={{ color: '#e879f9', fontWeight: 700, fontSize: 15, fontFamily: 'JetBrains Mono, monospace' }}>Sandan · Motor de IA</div>
          <div style={{ color: '#444', fontSize: 13, fontFamily: 'monospace', marginTop: 5 }}>GPT-4 · procesando en tiempo real</div>
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
          {[0, 1, 2].map(i => (
            <div key={i} style={{ width: 8, height: 8, borderRadius: '50%', background: '#e879f9', animation: `agendai-bounce 1s ${i * 0.14}s infinite` }} />
          ))}
        </div>
      </div>

      <div style={{ height: 3, background: '#1a1a24', borderRadius: 2, overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${(step / checks.length) * 100}%`, background: 'linear-gradient(90deg,#e879f9,#22d3ee)', transition: 'width 0.5s ease', borderRadius: 2 }} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
        {checks.map((c, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'flex-start', gap: 12, padding: '12px 14px',
            borderRadius: 12, transition: 'all 0.4s',
            background: step > i ? `${c.color}14` : 'rgba(26,26,36,0.65)',
            border: `1px solid ${step > i ? c.color + '40' : 'rgba(255,255,255,0.06)'}`,
            opacity: step > i ? 1 : 0.32,
            transform: step > i ? 'translateX(0)' : 'translateX(-5px)',
          }}>
            <div style={{ width: 20, height: 20, borderRadius: '50%', border: `2px solid ${step > i ? c.color : '#333'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all 0.3s', background: step > i ? c.color : 'transparent' }}>
              {step > i && <span style={{ color: '#000', fontSize: 11, fontWeight: 900 }}>✓</span>}
            </div>
            <div>
              <div style={{ color: step > i ? '#fff' : '#444', fontSize: 13, fontWeight: 600, transition: 'color 0.3s' }}>{c.label}</div>
              <div style={{ color: step > i ? c.color : '#333', fontSize: 12, fontFamily: 'monospace', marginTop: 4, transition: 'color 0.3s' }}>{c.detail}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center', color: '#777', fontSize: 12, fontFamily: 'monospace' }}>
        latencia promedio · <span style={{ color: '#a3e635' }}>0.38s</span>
      </div>
    </div>
  );
}

// ─── Escena 3: Respuesta automática ──────────────────────────────────────────

function SceneReply({ active }) {
  const msg = 'Hola Alejandro 👋 Tengo disponibilidad mañana a las *09:30 AM* (1 hora). ¿Te confirmo la cita para la revisión de frenos?';
  const { displayed, done } = useTypewriter(msg, 28, active);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ background: '#075E54', padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg,#22d3ee,#e879f9)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 700, color: '#000', flexShrink: 0 }}>AI</div>
        <div>
          <div style={{ color: '#fff', fontWeight: 700, fontSize: 15 }}>Sandan · Taller AutoFix</div>
          <div style={{ color: '#B2DFDB', fontSize: 13 }}>🤖 respondiendo automáticamente</div>
        </div>
      </div>

      <div style={{ flex: 1, background: '#0a0a0f', padding: '18px 16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
        <div style={{ alignSelf: 'flex-end', background: '#005C4B', borderRadius: '12px 0 12px 12px', padding: '12px 16px', maxWidth: '86%' }}>
          <div style={{ color: '#e8e8e8', fontSize: 14, lineHeight: 1.7 }}>...revisión de frenos urgente para mañana, ¿tienen disponibilidad?</div>
          <div style={{ color: '#B2DFDB', fontSize: 12, textAlign: 'right', marginTop: 6 }}>09:14 ✓✓</div>
        </div>

        {active && (
          <div style={{ alignSelf: 'flex-start', background: '#111118', borderRadius: '0 12px 12px 12px', padding: '14px 16px', maxWidth: '88%', border: '1px solid rgba(34,211,238,0.22)', boxShadow: '0 0 14px rgba(34,211,238,0.06)' }}>
            <div style={{ color: '#22d3ee', fontSize: 12, fontFamily: 'monospace', marginBottom: 6 }}>🤖 Sandan</div>
            <div style={{ color: '#e8e8e8', fontSize: 14, lineHeight: 1.75 }}>
              {displayed.split('*').map((part, i) =>
                i % 2 === 1
                  ? <strong key={i} style={{ color: '#a3e635' }}>{part}</strong>
                  : part
              )}
              {!done && <span style={{ color: '#22d3ee', animation: 'agendai-blink 0.7s infinite' }}>|</span>}
            </div>
            {done && (
              <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
                <div style={{ flex: 1, background: 'rgba(163,230,53,0.12)', border: '1px solid rgba(163,230,53,0.4)', color: '#a3e635', borderRadius: 10, padding: '10px 0', fontSize: 12, fontWeight: 700, textAlign: 'center' }}>✓ Sí, confirma</div>
                <div style={{ flex: 1, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#ddd', borderRadius: 10, padding: '10px 0', fontSize: 12, textAlign: 'center' }}>Otro horario</div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Escena 4: Confirmación ──────────────────────────────────────────────────

function SceneConfirm({ active }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (!active) { setPhase(0); return; }
    const t1 = setTimeout(() => setPhase(1), 500);
    const t2 = setTimeout(() => setPhase(2), 1600);
    const t3 = setTimeout(() => setPhase(3), 2900);
    return () => [t1, t2, t3].forEach(clearTimeout);
  }, [active]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: 20, gap: 14, justifyContent: 'center' }}>
      <div style={{ alignSelf: 'flex-end', background: '#005C4B', borderRadius: '12px 0 12px 12px', padding: '10px 14px', opacity: phase >= 1 ? 1 : 0, transform: phase >= 1 ? 'translateY(0)' : 'translateY(8px)', transition: 'all 0.4s' }}>
        <div style={{ color: '#e8e8e8', fontSize: 15, fontWeight: 600 }}>✅ Sí, confirma</div>
        <div style={{ color: '#B2DFDB', fontSize: 12, textAlign: 'right', marginTop: 5 }}>09:14 ✓✓</div>
      </div>

      <div style={{ background: 'linear-gradient(135deg,rgba(163,230,53,0.08),rgba(34,211,238,0.08))', border: '1px solid rgba(163,230,53,0.28)', borderRadius: 16, padding: '16px 18px', opacity: phase >= 2 ? 1 : 0, transform: phase >= 2 ? 'scale(1)' : 'scale(0.96)', transition: 'all 0.45s', boxShadow: phase >= 2 ? '0 0 24px rgba(163,230,53,0.12)' : 'none' }}>
        <div style={{ color: '#a3e635', fontSize: 12, fontFamily: 'monospace', marginBottom: 12 }}>✅ CITA CONFIRMADA</div>
        {[['Cliente','Alejandro Silva'],['Servicio','Revisión de frenos'],['Fecha','Mañana · 09:30 AM'],['Duración','1 hora'],['ID','#CITA-2847']].map(([k, v]) => (
          <div key={k} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, paddingBottom: 5, borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
            <span style={{ color: '#555', fontSize: 12 }}>{k}</span>
            <span style={{ color: '#e0e0e0', fontSize: 12, fontWeight: 600, fontFamily: k === 'ID' ? 'monospace' : 'inherit' }}>{v}</span>
          </div>
        ))}
      </div>

      <div style={{ background: 'rgba(34,211,238,0.06)', border: '1px solid rgba(34,211,238,0.25)', borderRadius: 14, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10, opacity: phase >= 3 ? 1 : 0, transition: 'opacity 0.4s' }}>
        <span style={{ fontSize: 15 }}>📲</span>
        <span style={{ color: '#22d3ee', fontSize: 13 }}>Recordatorio enviado para mañana 8:30 AM</span>
      </div>
    </div>
  );
}

// ─── Escena 5: Dashboard ─────────────────────────────────────────────────────

function SceneDashboard({ active }) {
  const [highlight, setHighlight] = useState(false);
  const [count, setCount] = useState(23);

  useEffect(() => {
    if (!active) { setHighlight(false); setCount(23); return; }
    const t = setTimeout(() => { setHighlight(true); setCount(24); }, 700);
    return () => clearTimeout(t);
  }, [active]);

  const rows = [
    { hora: '08:00', cliente: 'María Torres',   serv: 'Cambio aceite',    estado: 'lista',    color: '#a3e635', new: false },
    { hora: '09:30', cliente: 'Alejandro Silva', serv: 'Rev. frenos',      estado: 'nueva',    color: '#22d3ee', new: true  },
    { hora: '11:00', cliente: 'Carlos Mendez',   serv: 'Diagnóstico',      estado: 'pendiente', color: '#fbbf24', new: false },
    { hora: '14:30', cliente: 'Laura Gómez',     serv: 'Alineación',       estado: 'pendiente', color: '#fbbf24', new: false },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ padding: '12px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#a3e635', animation: 'agendai-blink 1.6s infinite' }} />
          <span style={{ color: '#a3e635', fontSize: 12, fontFamily: 'monospace' }}>Dashboard · en vivo</span>
        </div>
        <div style={{ display: 'flex', gap: 18 }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 20, fontWeight: 800, lineHeight: 1, color: highlight ? '#22d3ee' : '#fff', transition: 'color 0.4s' }}>{count}</div>
            <div style={{ color: '#777', fontSize: 12 }}>citas hoy</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 20, fontWeight: 800, lineHeight: 1, color: '#a3e635' }}>$1.2M</div>
            <div style={{ color: '#777', fontSize: 12 }}>ingresos</div>
          </div>
        </div>
      </div>

      <div style={{ flex: 1, padding: '6px 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '72px 1.4fr 1.4fr 110px', padding: '8px 16px', marginBottom: 4 }}>
          {['HORA','CLIENTE','SERVICIO','ESTADO'].map(h => (
            <span key={h} style={{ color: '#777', fontSize: 12, fontFamily: 'monospace', letterSpacing: 0.9 }}>{h}</span>
          ))}
        </div>
        {rows.map((r, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '72px 1.4fr 1.4fr 110px', padding: '14px 16px', alignItems: 'center', background: r.new && highlight ? 'rgba(34,211,238,0.08)' : i % 2 !== 0 ? 'rgba(255,255,255,0.02)' : 'transparent', borderLeft: r.new && highlight ? '2px solid #22d3ee' : '2px solid transparent', transition: 'all 0.4s' }}>
            <span style={{ color: '#ddd', fontSize: 13, fontFamily: 'monospace' }}>{r.hora}</span>
            <span style={{ fontSize: 13, color: '#f5f5f5', fontWeight: r.new ? 700 : 500 }}>{r.cliente}</span>
            <span style={{ fontSize: 12, color: '#aaa' }}>{r.serv}</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: r.color, boxShadow: r.new && highlight ? `0 0 8px ${r.color}` : 'none', transition: 'box-shadow 0.5s' }} />
              <span style={{ color: r.color, fontSize: 12, fontFamily: 'monospace', textTransform: 'uppercase', letterSpacing: 0.5 }}>{r.estado}</span>
            </div>
          </div>
        ))}
      </div>

      <div style={{ padding: '12px 16px', borderTop: '1px solid rgba(255,255,255,0.04)', display: 'flex', justifyContent: 'space-between' }}>
        <span style={{ color: '#aaa', fontSize: 12, fontFamily: 'monospace' }}>🟢 sincronizado hace <span style={{ color: '#a3e635' }}>2s</span></span>
        <span style={{ color: '#aaa', fontSize: 12 }}>Sandan v2.1</span>
      </div>
    </div>
  );
}

// ─── Componente principal ────────────────────────────────────────────────────
// Props opcionales:
//   activeStep    {number}   — paso activo controlado desde ComoFuncionaSection
//   onStepChange  {function} — callback cuando el usuario cambia de escena

export default function AgendAIVideoDemo({ activeStep: externalStep, onStepChange }) {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hasAutoPlayed, setHasAutoPlayed] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const intervalRef = useRef(null);
  const tickRef = useRef(null);
  const demoRef = useRef(null);

  // Si ComoFuncionaSection pasa activeStep, sincronizamos
  useEffect(() => {
    if (externalStep !== undefined && externalStep !== sceneIndex) {
      goScene(externalStep);
    }
  }, [externalStep]);

  const current = SCENES[sceneIndex];

  useEffect(() => {
    if (!demoRef.current || hasAutoPlayed) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlaying(true);
          setHasAutoPlayed(true);
        }
      },
      { threshold: 0.45 }
    );

    observer.observe(demoRef.current);
    return () => observer.disconnect();
  }, [hasAutoPlayed]);

  function goScene(i) {
    clearTimeout(intervalRef.current);
    clearInterval(tickRef.current);
    setSceneIndex(i);
    setElapsed(0);
    if (onStepChange) onStepChange(i);
  }

  function repeatDemo() {
    goScene(0);
    setPlaying(true);
    setHasAutoPlayed(true);
  }

  // Auto-avance
  useEffect(() => {
    if (!playing) return;
    clearTimeout(intervalRef.current);
    clearInterval(tickRef.current);
    setElapsed(0);

    tickRef.current = setInterval(() => setElapsed(e => e + 50), 50);
    intervalRef.current = setTimeout(() => {
      const next = (sceneIndex + 1) % SCENES.length;
      setSceneIndex(next);
      if (onStepChange) onStepChange(next);
    }, current.duration);

    return () => { clearTimeout(intervalRef.current); clearInterval(tickRef.current); };
  }, [sceneIndex, playing]);

  const progress = Math.min(elapsed / current.duration, 1);
  const sceneProps = { active: playing };

  return (
    <>
      <style>{`
        @keyframes agendai-blink   { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes agendai-bounce  { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-4px)} }
      `}</style>

      {/* Ventana flotante */}
      <div ref={demoRef} style={{ background: '#111118', overflow: 'hidden', borderRadius: 14 }}>

        {/* Barra de título (dots macOS) */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '9px 13px', background: '#0d0d14', borderBottom: '1px solid rgba(255,255,255,0.05)', userSelect: 'none' }}>
          <div style={{ display: 'flex', gap: 5 }}>
            {['#ff5f57','#febc2e','#28c840'].map((c, i) => (
              <div key={i} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />
            ))}
          </div>
          <div style={{ color: '#3a3a4a', fontSize: 12, fontFamily: 'monospace' }}>Sandan · demo en vivo</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              onClick={() => setPlaying(p => !p)}
              style={{ background: 'none', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 5, color: '#555', cursor: 'pointer', padding: '3px 10px', fontSize: 11 }}
            >
              {playing ? '⏸' : '▶'}
            </button>
            <button
              onClick={repeatDemo}
              style={{ background: 'none', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 5, color: '#555', cursor: 'pointer', padding: '3px 10px', fontSize: 11 }}
            >
              ⟳ Repetir
            </button>
          </div>
        </div>

        {/* Barra de progreso */}
        <div style={{ height: 2, background: '#1a1a24' }}>
          <div style={{ height: '100%', width: `${progress * 100}%`, background: 'linear-gradient(90deg,#22d3ee,#e879f9)', transition: 'width 0.05s linear' }} />
        </div>

        {/* Escena activa */}
        <div style={{ height: 500, overflow: 'hidden' }}>
          {sceneIndex === 0 && <SceneWhatsapp {...sceneProps} />}
          {sceneIndex === 1 && <SceneAI {...sceneProps} />}
          {sceneIndex === 2 && <SceneReply {...sceneProps} />}
          {sceneIndex === 3 && <SceneConfirm {...sceneProps} />}
          {sceneIndex === 4 && <SceneDashboard {...sceneProps} />}
        </div>

        {/* Footer con dots de navegación */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '9px 13px', background: '#0d0d14', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
            {SCENES.map((s, i) => (
              <button
                key={i}
                onClick={() => goScene(i)}
                title={s.label}
                style={{ height: 7, width: i === sceneIndex ? 20 : 7, borderRadius: 4, border: 'none', cursor: 'pointer', padding: 0, transition: 'all 0.32s', background: i === sceneIndex ? '#22d3ee' : i < sceneIndex ? 'rgba(34,211,238,0.28)' : 'rgba(255,255,255,0.1)' }}
              />
            ))}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 3 }}>
            <div style={{ color: '#3a3a4a', fontSize: 11, fontFamily: 'monospace' }}>{current.label}</div>
            {!hasAutoPlayed && !playing && (
              <div style={{ color: '#777', fontSize: 10, fontFamily: 'monospace' }}>
                Pasa por esta sección para activar la demo.
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}