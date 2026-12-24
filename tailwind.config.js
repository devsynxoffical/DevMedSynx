/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#00236f',
          800: '#001c39',
          900: '#00236f',
        },
        primary: {
          DEFAULT: '#00236f',
          container: '#1e3a8a',
        },
        'slate-blue': '#334155',
        'ice-blue-bg': '#eff6ff',
        surface: {
          DEFAULT: '#f7f9fb',
          variant: '#e0e3e5',
          'container-highest': '#e0e3e5',
        },
        'on-background': '#191c1e',
        'on-surface': '#191c1e',
        'outline-variant': '#c5c5d3',
        teal: {
          DEFAULT: '#1e3a8a',
          hover: '#163075',
        },
        mint: '#eff6ff',
        warm: '#eff6ff',
        success: '#2ECC71'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['"Source Serif 4"', 'Georgia', 'serif'],
        lexend: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px rgba(30, 58, 138, 0.28)',
        'glow-lg': '0 24px 80px rgba(30, 58, 138, 0.22)',
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'float-medium': 'float 6s ease-in-out infinite',
        'float-fast': 'float 5s ease-in-out infinite',
        'pulse-line': 'pulseLine 3s ease-in-out infinite',
        'marquee': 'marquee 30s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(1.5deg)' },
        },
        pulseLine: {
          '0%, 100%': { opacity: 0.4 },
          '50%': { opacity: 1 },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        }
      }
    },
  },
  plugins: [],
}
