// src/pages/SandanHome.jsx
import SandanHero      from '../components/seccion/sandan/SandanHero'
import SandanServicios from '../components/seccion/sandan/SandanServicios'
import SandanProceso   from '../components/seccion/sandan/SandanProceso'
import SandanCTA       from '../components/seccion/sandan/SandanCTA'

export default function SandanHome() {
  return (
    <div className="min-h-screen bg-void-900 text-zinc-100">

      {/* ── Navbar propio de Sandan ── */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-void-900/80 backdrop-blur-xl border-b border-zinc-800/60">
        <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">

          {/* Logo Sandan */}
          <a href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-[#2563EB] flex items-center justify-center
                            text-white font-black text-sm transition-all duration-300
                            group-hover:bg-[#3B82F6]">
              S
            </div>
            <span className="font-black text-base text-zinc-100 tracking-tight">
              San<span className="text-[#2563EB]">dan</span>
            </span>
          </a>

          {/* Links desktop */}
          <ul className="hidden md:flex items-center gap-1 list-none">
            {[
              { href: '#servicios', label: 'Servicios' },
              { href: '#proceso',   label: 'Proceso'   },
            ].map(({ href, label }) => (
              <li key={href}>
                <a href={href}
                   className="px-4 py-2 text-sm text-zinc-400 hover:text-zinc-100
                              rounded-lg hover:bg-zinc-800/50 transition-all duration-150 font-mono
                              no-underline">
                  {label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <a href="mailto:contacto@sandan.co"
             className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-lg
                        bg-[#2563EB] hover:bg-[#3B82F6] text-white text-sm font-semibold
                        transition-colors duration-200 no-underline">
            Hablar con un asesor
          </a>
        </nav>
      </header>

      {/* ── Secciones ── */}
      <main className="pt-16">
        <SandanHero />

        <div className="max-w-6xl mx-auto px-4">
          <div className="divider-neon" />
        </div>

        <SandanServicios />

        <div className="max-w-6xl mx-auto px-4">
          <div className="divider-neon" />
        </div>

        <SandanProceso />

        <div className="max-w-6xl mx-auto px-4">
          <div className="divider-neon" />
        </div>

        <SandanCTA />
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-zinc-800/60 py-8 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="flex items-center gap-2 font-black text-sm">
            San<span className="text-[#2563EB]">dan</span>
            <span className="text-zinc-600 font-normal font-mono text-xs">© 2025</span>
          </span>
          <span className="text-xs text-zinc-500 font-mono">
            Automatización empresarial · Bogotá, Colombia
          </span>
        </div>
      </footer>
    </div>
  )
}
