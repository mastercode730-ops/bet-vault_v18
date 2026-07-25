/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#060913',
          900: '#090e1e',
          800: '#0f172a',
          700: '#1e293b',
        },
        cyber: {
          cyan: '#06b6d4',
          emerald: '#10b981',
          neon: '#22c55e',
          gold: '#f59e0b',
          violet: '#8b5cf6',
        },
        glass: {
          light: 'rgba(255, 255, 255, 0.05)',
          medium: 'rgba(255, 255, 255, 0.08)',
          border: 'rgba(255, 255, 255, 0.12)',
          highlight: 'rgba(6, 182, 212, 0.2)',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'glass-glow': '0 8px 32px 0 rgba(0, 0, 0, 0.37), 0 0 20px rgba(6, 182, 212, 0.15)',
        'neon-emerald': '0 0 25px rgba(16, 185, 129, 0.4)',
        'neon-cyan': '0 0 25px rgba(6, 182, 212, 0.4)',
        'neon-gold': '0 0 25px rgba(245, 158, 11, 0.4)',
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
};
