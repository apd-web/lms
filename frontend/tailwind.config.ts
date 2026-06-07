import tailwindPlugin from 'tailwindcss/plugin';

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        slate: {
          '900/50': 'rgba(15, 23, 42, 0.5)',
          '950/50': 'rgba(2, 6, 23, 0.5)',
          '800/30': 'rgba(30, 41, 59, 0.3)',
          '900/60': 'rgba(15, 23, 42, 0.6)',
          '800/50': 'rgba(30, 41, 59, 0.5)',
        },
        cyan: {
          '300/70': 'rgba(34, 211, 238, 0.7)',
          '400/50': 'rgba(34, 211, 238, 0.5)',
          '400/60': 'rgba(34, 211, 238, 0.6)',
          '500/20': 'rgba(6, 182, 212, 0.2)',
          '500/30': 'rgba(6, 182, 212, 0.3)',
        },
      },
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'xl-glass': '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
      },
    },
  },
  plugins: [
    tailwindPlugin(function ({ addUtilities }) {
      addUtilities({
        '.glass': {
          '@apply backdrop-blur-xl border border-white/10 bg-white/5': {},
        },
        '.glass-dark': {
          '@apply backdrop-blur-xl border border-white/5 bg-slate-950/50': {},
        },
      });
    }),
  ],
};
