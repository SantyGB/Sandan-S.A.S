import { useState, useEffect } from 'react'

const NAV_LINKS = [
  { href: '#demo',    label: 'Demo'    },
  { href: '#gestion', label: 'Gestión' },
  { href: '#precios', label: 'Precios' },
]

export default function Navbar({ brand = 'AgendAI' }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const isSandan = brand.toLowerCase() === 'sandan'
  const logoBg = isSandan ? 'bg-[#2563EB]' : 'bg-gradient-to-br from-neon-cyan to-neon-fuchsia'
  const badge = isSandan ? 'S' : 'A'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${scrolled
          ? 'bg-void-900/80 backdrop-blur-xl border-b border-zinc-800/60'
          : 'bg-transparent'
        }`}
    >
      <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">

        {/* Logo */}
        <a href="/" className="flex items-center gap-2.5 group">
          <div className={`w-8 h-8 rounded-lg ${logoBg}
                          flex items-center justify-center text-white font-black text-sm
                          shadow-neon-cyan group-hover:shadow-neon-fuchsia transition-all duration-300`}>
            {badge}
          </div>
          <span className="font-black text-base text-zinc-100 tracking-tight">
            {isSandan ? (
              <>San<span className="text-[#2563EB]">dan</span></>
            ) : (
              <>Agend<span className="text-neon-cyan">AI</span></>
            )}
          </span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}
                 className="px-4 py-2 text-sm text-zinc-400 hover:text-zinc-100
                            rounded-lg hover:bg-zinc-800/50 transition-all duration-150 font-mono">
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button className="text-sm text-zinc-400 hover:text-zinc-100 transition-colors px-3 py-1.5 font-mono">
            Iniciar sesión
          </button>
          <button className="btn-neon-cyan text-xs py-2 px-4">
            Empezar gratis
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 text-zinc-400 hover:text-zinc-100 transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menú"
        >
          <div className={`w-5 h-0.5 bg-current transition-all duration-200 ${mobileOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
          <div className={`w-5 h-0.5 bg-current my-1 transition-all duration-200 ${mobileOpen ? 'opacity-0' : ''}`} />
          <div className={`w-5 h-0.5 bg-current transition-all duration-200 ${mobileOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-void-900/95 backdrop-blur-xl border-b border-zinc-800/60
                        px-4 py-4 space-y-1 animate-fade-in">
          {NAV_LINKS.map(({ href, label }) => (
            <a key={href} href={href}
               onClick={() => setMobileOpen(false)}
               className="block px-4 py-2.5 text-sm text-zinc-400 hover:text-zinc-100
                          rounded-lg hover:bg-zinc-800/50 transition-colors font-mono">
              {label}
            </a>
          ))}
          <div className="pt-3 border-t border-zinc-800/60 flex flex-col gap-2">
            <button className="w-full text-sm text-zinc-400 py-2 text-left px-4 font-mono">
              Iniciar sesión
            </button>
            <button className="btn-neon-cyan text-sm justify-center">
              Empezar gratis
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
