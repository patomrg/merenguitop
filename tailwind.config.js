/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FFF4B8',
        sun: '#FDE047',
        ink: '#111111',
        white: '#FFFFFF',
      },
      fontFamily: {
        display: ['"Bowlby One"', 'Impact', 'sans-serif'],
        sans: ['Figtree', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        brut: '4px 4px 0px #111111',
        'brut-sm': '2px 2px 0px #111111',
        'brut-lg': '6px 6px 0px #111111',
      },
      borderWidth: { 3: '3px' },
      keyframes: {
        stamp: {
          '0%': { transform: 'scale(2.2) rotate(-14deg)', opacity: '0' },
          '60%': { transform: 'scale(0.92) rotate(-6deg)', opacity: '1' },
          '100%': { transform: 'scale(1) rotate(-6deg)', opacity: '1' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        },
      },
      animation: {
        stamp: 'stamp 0.45s cubic-bezier(.2,.9,.3,1.2) both',
        wiggle: 'wiggle 0.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};