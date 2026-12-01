/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Light Architectural Forest & Forge Design System (100% Light Canvas — see DESIGN.md)
        alabaster: {
          DEFAULT: '#F4F1EA',
          surface: '#FAF8F4',
          tinted: '#EAE5D9',
          border: '#C9C3B5',
        },
        brand: {
          forest: '#1B4332',
          cypress: '#245A43',
          pine: '#2D6A4F',
        },
        accent: {
          DEFAULT: '#C86D3B', // Macho focal touch: Burnished Copper / Forge Bronze
          copper: '#C86D3B',
          deep: '#B25624',
        },
        ink: {
          DEFAULT: '#111513',
          muted: '#4A534E',
        },
        primary: '#1B4332',
      },
      fontFamily: {
        display: ['Oswald', 'Anton', 'Impact', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-in-out',
        'slide-up': 'slideUp 0.8s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
