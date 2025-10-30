/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      keyframes: {
        squareDraw: {
          '0%': { clipPath: 'inset(100% 0 0 0)' },
          '25%': { clipPath: 'inset(0 100% 0 0)' },
          '50%': { clipPath: 'inset(0 0 100% 0)' },
          '75%': { clipPath: 'inset(0 0 0 100%)' },
          '100%': { clipPath: 'inset(0 0 0 0)' },
        },
      },
      animation: {
        'square-draw': 'squareDraw 2.5s ease-in-out forwards',
      },
      fontFamily: {
        montserrat: ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
