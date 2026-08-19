/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cyber: {
          950: '#060608',
          900: '#0a0a0f',
          850: '#0f0f16',
          800: '#14141d',
          750: '#1a1a26',
          700: '#222232',
          600: '#2f2f45',
          500: '#434360',
          400: '#717196',
          300: '#a3a3c2',
          200: '#d1d1e0',
          100: '#ebebf2',
          50: '#f7f7fa',
        },
        brand: {
          orange: '#FF5500',
          'orange-glow': '#FF3E00',
          'orange-light': '#FF7733',
          acid: '#D2FF00',
          cyan: '#00F0FF',
          purple: '#A855F7',
          blood: '#FF1A4B'
        }
      },
      fontFamily: {
        mono: ['"Space Mono"', '"JetBrains Mono"', 'Menlo', 'Consolas', 'monospace'],
        sans: ['"Outfit"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Syne"', '"Outfit"', 'sans-serif']
      },
      boxShadow: {
        'neon-orange': '0 0 25px rgba(255, 85, 0, 0.45)',
        'neon-orange-sm': '0 0 10px rgba(255, 85, 0, 0.35)',
        'neon-acid': '0 0 25px rgba(210, 255, 0, 0.45)',
        'neon-cyan': '0 0 25px rgba(0, 240, 255, 0.45)',
        'panel': '0 20px 40px -15px rgba(0, 0, 0, 0.8), 0 0 1px 1px rgba(255, 255, 255, 0.05)',
      },
      backgroundImage: {
        'grid-pattern': "radial-gradient(rgba(255, 255, 255, 0.07) 1px, transparent 1px)",
        'cyber-gradient': "linear-gradient(135deg, rgba(255,85,0,0.15) 0%, rgba(10,10,15,0.8) 100%)",
        'noise': "url('data:image/svg+xml;utf8,<svg viewBox=\"0 0 200 200\" xmlns=\"http://www.w3.org/2000/svg\"><filter id=\"noiseFilter\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.8\" numOctaves=\"3\" stitchTiles=\"stitch\"/></filter><rect width=\"100%\" height=\"100%\" filter=\"url(%23noiseFilter)\" opacity=\"0.03\"/></svg>')",
      },
      animation: {
        'pulse-glow': 'pulseGlow 2.5s infinite ease-in-out',
        'scanline': 'scanline 8s linear infinite',
        'fade-in': 'fadeIn 0.3s ease-out forwards',
        'slide-up': 'slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-left': 'slideLeft 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.02)' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideLeft: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        }
      }
    },
  },
  plugins: [],
}
