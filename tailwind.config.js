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
        indigo: {
          deep: '#264653',
        },
        vermilion: '#E76F51',
        matcha: '#2A9D8F',
        gold: '#E9C46A',
        washi: '#FAF3E0',
        sumi: '#1A1A2E',
        sakura: '#FFB7C5',
       fuji: '#8B5CF6',
      },
      fontFamily: {
        mincho: ['"Shippori Mincho"', 'serif'],
        sans: ['"Noto Sans JP"', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'pulse-soft': 'pulseSoft 4s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'wave': 'wave 15s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        wave: {
          '0%': { transform: 'translateX(0) translateY(0)' },
          '25%': { transform: 'translateX(-5%) translateY(-3%)' },
          '50%': { transform: 'translateX(0) translateY(-6%)' },
          '75%': { transform: 'translateX(5%) translateY(-3%)' },
          '100%': { transform: 'translateX(0) translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
