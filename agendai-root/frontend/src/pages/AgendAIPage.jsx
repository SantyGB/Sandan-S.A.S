// src/pages/AgendAIPage.jsx
// Este archivo contiene exactamente lo que antes estaba en App.jsx
// Solo se movió aquí para que conviva con la nueva página de Sandan

import Navbar              from '../components/layout/Navbar'
import HeroSection         from '../components/seccion/HeroSection'
import { ComoFuncionaSection } from '../components/seccion/ComoFuncionaSection'
import DemoSection         from '../components/seccion/DemoSection'
import GestionCitasSection from '../components/seccion/GestionCitasSection'

export default function AgendAIPage() {
  return (
    <div className="min-h-screen bg-void-900 text-zinc-100">
      <Navbar brand="Sandan" />
      <main>
        <HeroSection />

        <div className="max-w-6xl mx-auto px-4">
          <div className="divider-neon" />
        </div>

        <ComoFuncionaSection />

        <div className="max-w-6xl mx-auto px-4">
          <div className="divider-neon" />
        </div>

        <DemoSection />

        <div className="max-w-6xl mx-auto px-4">
          <div className="divider-neon" />
        </div>

        <GestionCitasSection />
      </main>

      <footer className="border-t border-zinc-800/60 py-8 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="flex items-center gap-2 font-black text-sm">
            Agend<span className="text-neon-cyan">AI</span>
            <span className="text-zinc-600 font-normal font-mono text-xs">© 2025</span>
          </span>
          <span className="text-xs text-zinc-600 font-mono flex items-center gap-1.5">
            <span className="status-dot" />
            Sistema operativo · todos los servicios activos
          </span>
        </div>
      </footer>
    </div>
  )
}
