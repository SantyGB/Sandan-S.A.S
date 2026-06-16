export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        neon: {
          cyan:    '#22d3ee',
          fuchsia: '#e879f9',
          lime:    '#a3e635',
          amber:   '#fbbf24',
        },
        void: {
          950: '#05050a',
          900: '#0a0a0f',
          800: '#111118',
          700: '#1a1a24',
          600: '#24242f',
        },
      },
      backgroundImage: {
        'grid-void': `
          linear-gradient(rgba(34,211,238,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(34,211,238,0.04) 1px, transparent 1px)
        `,
        'glow-cyan':    'radial-gradient(ellipse at center, rgba(34,211,238,0.15) 0%, transparent 70%)',
        'glow-fuchsia': 'radial-gradient(ellipse at center, rgba(232,121,249,0.15) 0%, transparent 70%)',
      },
      backgroundSize: {
        'grid': '40px 40px',
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        'scale-up': {
          from: { transform: 'scale(0.95)', opacity: '0' },
          to:   { transform: 'scale(1)',    opacity: '1' },
        },
        'scanline': {
          '0%':   { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        'glow-pulse-cyan': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(34,211,238,0.3), 0 0 60px rgba(34,211,238,0.1)' },
          '50%':      { boxShadow: '0 0 40px rgba(34,211,238,0.6), 0 0 80px rgba(34,211,238,0.2)' },
        },
        'glow-pulse-fuchsia': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(232,121,249,0.3)' },
          '50%':      { boxShadow: '0 0 40px rgba(232,121,249,0.6)' },
        },
        'border-flow': {
          '0%':   { backgroundPosition: '0% 50%' },
          '50%':  { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-8px)' },
        },
        'typing-dot': {
          '0%, 80%, 100%': { transform: 'scale(0)', opacity: '0' },
          '40%':           { transform: 'scale(1)', opacity: '1' },
        },
      },
      animation: {
        'fade-in':             'fade-in 0.4s ease-in-out',
        'scale-up':            'scale-up 0.3s ease-out',
        'scanline':            'scanline 8s linear infinite',
        'glow-pulse-cyan':     'glow-pulse-cyan 2.5s ease-in-out infinite',
        'glow-pulse-fuchsia':  'glow-pulse-fuchsia 2.5s ease-in-out infinite',
        'border-flow':         'border-flow 4s ease infinite',
        'float':               'float 4s ease-in-out infinite',
        'typing-dot':          'typing-dot 1.4s infinite ease-in-out',
      },
      boxShadow: {
        'neon-cyan':    '0 0 20px rgba(34,211,238,0.4),  0 0 60px rgba(34,211,238,0.15)',
        'neon-fuchsia': '0 0 20px rgba(232,121,249,0.4), 0 0 60px rgba(232,121,249,0.15)',
        'neon-lime':    '0 0 20px rgba(163,230,53,0.4),  0 0 60px rgba(163,230,53,0.15)',
        'glass':        '0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)',
      },
    },
  },
  plugins: [],
}
