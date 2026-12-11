/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: {
      ink: '#080d18', panel: '#101827', line: '#263449', muted: '#91a0b7',
      accent: '#9b8cff', aqua: '#5eead4'
    },
    boxShadow: { glow: '0 0 55px rgba(155,140,255,.14)' },
    backgroundImage: { 'hero-grid': 'linear-gradient(rgba(148,163,184,.055) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,.055) 1px, transparent 1px)' }
  } },
  plugins: []
}
