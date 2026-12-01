/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0e1c2f',
        ink: '#0b1c30',
        muted: '#64748B',
        subtle: '#44474c',
        surface: '#f8f9ff',
        'surface-low': '#eff4ff',
        'surface-mid': '#e5eeff',
        'surface-high': '#dce9ff',
        brand: { DEFAULT: '#F97316', dark: '#EA580C' },
        sky: { DEFAULT: '#006398', light: '#cce5ff', soft: '#5bb8fe', dim: '#bac7e1' },
        mint: '#10B981',
        teal: '#0D9488',
        danger: { DEFAULT: '#ba1a1a', soft: '#ffdad6' },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        site: '1280px',
      },
      boxShadow: {
        card: '0 1px 3px rgba(11,25,44,0.06), 0 1px 2px rgba(11,25,44,0.04)',
        lift: '0 12px 32px rgba(11,25,44,0.10)',
        brand: '0 4px 14px rgba(249,115,22,0.30)',
      },
      keyframes: {
        'fade-in': { from: { opacity: 0 }, to: { opacity: 1 } },
        'pop-in': {
          from: { opacity: 0, transform: 'translateY(8px) scale(0.98)' },
          to: { opacity: 1, transform: 'translateY(0) scale(1)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.2s ease-out',
        'pop-in': 'pop-in 0.22s ease-out',
      },
    },
  },
  plugins: [],
};
