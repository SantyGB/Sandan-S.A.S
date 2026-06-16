import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import AgendAIVideoDemo from './AgendAIVideoDemo';

export function ComoFuncionaSection() {
  const containerRef = useRef(null);
  const stepsRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  const pasos = [
    {
      numero: 1,
      titulo: "Cliente envía mensaje",
      descripcion: "Un cliente escribe su solicitud en WhatsApp o Web",
      icono: "chat",
    },
    {
      numero: 2,
      titulo: "IA procesa en tiempo real",
      descripcion: "Sandan entiende la solicitud y busca disponibilidad",
      icono: "brain",
    },
    {
      numero: 3,
      titulo: "Ofrece cita automáticamente",
      descripcion: "Sugiere horarios disponibles de forma instantánea",
      icono: "calendar",
    },
    {
      numero: 4,
      titulo: "Cliente confirma",
      descripcion: "Cliente acepta y cita se agenda automáticamente",
      icono: "check",
    },
    {
      numero: 5,
      titulo: "Admin ve en vivo",
      descripcion: "Dashboard se actualiza al instante con la nueva cita",
      icono: "bolt",
    },
  ];

  function StepIcon({ type }) {
    const baseClass = 'h-6 w-6 stroke-current'
    switch (type) {
      case 'chat':
        return (
          <svg className={baseClass} viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.48 8.48 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7A8.38 8.38 0 014 11.5a8.5 8.5 0 018.5-8.5 8.5 8.5 0 018.5 8.5z" />
            <path d="M8 11h8" />
            <path d="M8 15h5" />
          </svg>
        )
      case 'brain':
        return (
          <svg className={baseClass} viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 5.5c-1.5 0-2.5 1-2.5 2.5v1.5H6.5A2.5 2.5 0 004 12v2.5a2.5 2.5 0 002.5 2.5H7.5V18a2.5 2.5 0 002.5 2.5h4a2.5 2.5 0 002.5-2.5v-1.5h1a2.5 2.5 0 002.5-2.5V12a2.5 2.5 0 00-2.5-2.5h-1V8a2.5 2.5 0 00-2.5-2.5h-4z" />
            <path d="M12 2v4" />
            <path d="M8 6h8" />
          </svg>
        )
      case 'calendar':
        return (
          <svg className={baseClass} viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M16 3v4" />
            <path d="M8 3v4" />
            <path d="M3 11h18" />
          </svg>
        )
      case 'check':
        return (
          <svg className={baseClass} viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 13l4 4L19 7" />
          </svg>
        )
      case 'bolt':
        return (
          <svg className={baseClass} viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
          </svg>
        )
      case 'refresh':
        return (
          <svg className={baseClass} viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4.93 4.93a10 10 0 0114.14 0L20 6" />
            <path d="M20 4v4h-4" />
            <path d="M19.07 19.07a10 10 0 01-14.14 0L4 18" />
            <path d="M4 20v-4h4" />
          </svg>
        )
      case 'target':
        return (
          <svg className={baseClass} viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="7" />
            <circle cx="12" cy="12" r="3" />
            <path d="M12 5v2" />
            <path d="M12 17v2" />
            <path d="M5 12h2" />
            <path d="M17 12h2" />
          </svg>
        )
      default:
        return null
    }
  }

  // El paso activo solo cambia por clic o por el avance automático del demo.
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const rightVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section
      ref={containerRef}
      className="py-24 bg-void-900 border-y border-void-700/50 relative overflow-hidden"
    >
      {/* Fondo decorativo */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-neon-cyan/20 rounded-full blur-3xl"
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-72 h-72 bg-neon-fuchsia/20 rounded-full blur-3xl"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </div>

      <div className="container mx-auto max-w-[1440px] px-4 relative z-10">

        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-flex items-center gap-2 rounded-full border border-neon-cyan/30 bg-neon-cyan/5 px-4 py-2 text-xs font-mono text-neon-cyan mb-4"
            whileHover={{ boxShadow: "0 0 20px rgba(34,211,238,0.3)" }}
          >
            <motion.span animate={{ opacity: [0.5, 1] }} transition={{ duration: 1, repeat: Infinity }}>
              ◆
            </motion.span>
            Flujo de automatización
          </motion.div>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-5">
            ¿Cómo funciona Sandan?
          </h2>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            Observa en tiempo real cómo tu negocio agenda citas sin intervención humana
          </p>
        </motion.div>

        {/* Layout principal: steps izquierda + video derecha */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-20 items-start">

          {/* ── Izquierda: lista de pasos ── */}
          <motion.div
            ref={stepsRef}
            className="space-y-4 h-full lg:max-w-[620px] mx-auto lg:mx-0"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {pasos.map((paso, index) => (
              <motion.button
                key={index}
                data-step={index}
                onClick={() => setActiveStep(index)}
                variants={itemVariants}
                whileHover={{ x: 10 }}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-300 cursor-pointer group ${
                  activeStep === index
                    ? 'border-neon-cyan/80 bg-neon-cyan/10 shadow-lg shadow-neon-cyan/20'
                    : 'border-void-700 bg-void-800/50 hover:border-neon-cyan/40 hover:bg-void-700/50'
                }`}
              >
                <div className="flex items-start gap-4">
                  <motion.div
                    className="w-10 h-10 rounded-lg bg-zinc-950/70 border border-zinc-800 flex items-center justify-center text-zinc-100 flex-shrink-0"
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <StepIcon type={paso.icono} />
                  </motion.div>
                  <div className="flex-1 min-w-0">
                    <h3 className={`font-semibold text-base md:text-lg mb-1 transition-colors ${
                      activeStep === index ? 'text-neon-cyan' : 'text-white group-hover:text-neon-cyan'
                    }`}>
                      Paso {paso.numero}: {paso.titulo}
                    </h3>
                    <p className="text-sm text-zinc-400">{paso.descripcion}</p>
                  </div>
                  {activeStep === index && (
                    <motion.div
                      className="w-1 h-full bg-gradient-to-b from-neon-cyan to-transparent rounded-full"
                      layoutId="activeIndicator"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </div>
              </motion.button>
            ))}
          </motion.div>

          {/* ── Derecha: video demo animado (sticky) ── */}
          <motion.div
            className="hidden lg:block lg:sticky lg:top-20 self-start"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={rightVariants}
          >
            {/* Contenedor con el mismo glass-card del proyecto */}
            <div className="glass-card rounded-[2rem] overflow-hidden min-h-[560px] w-full max-w-[1000px]">
              <AgendAIVideoDemo
                activeStep={activeStep}
                onStepChange={setActiveStep}
              />
            </div>
          </motion.div>

          {/* ── Versión mobile del demo (debajo de los pasos) ── */}
          <motion.div
              className="block lg:hidden mt-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="glass-card rounded-2xl overflow-hidden min-h-[560px]">
                <AgendAIVideoDemo
                  activeStep={activeStep}
                  onStepChange={setActiveStep}
                />
              </div>
            </motion.div>

        </div>

        {/* ── Beneficios ── */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {[
            { icono: "bolt", titulo: "Instantáneo",    desc: "Respuestas en menos de 1 segundo" },
            { icono: "refresh", titulo: "Sin latencia",   desc: "Dashboard actualiza en tiempo real" },
            { icono: "target", titulo: "100% automático", desc: "Sin intervención humana necesaria" },
          ].map((b, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ y: -5, boxShadow: "0 0 20px rgba(34,211,238,0.2)" }}
              className="bg-void-800/50 border border-void-700 rounded-xl p-4 text-center hover:border-neon-cyan/50 transition-colors"
            >
              <motion.div
                className="mb-2"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-3xl bg-zinc-950/70 border border-zinc-800 text-zinc-100">
                  <StepIcon type={b.icono} />
                </div>
              </motion.div>
              <h4 className="text-white font-semibold text-sm mb-1">{b.titulo}</h4>
              <p className="text-zinc-500 text-xs">{b.desc}</p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}