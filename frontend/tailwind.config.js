/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        azul: {
          50: '#e6e8ec',
          100: '#b3b8c4',
          200: '#80889d',
          300: '#4d5875',
          400: '#1a284d',
          500: '#0f1d35',
          600: '#0c1629',
          700: '#09101e',
          800: '#060b14',
          900: '#03050a',
        },
        dorado: {
          50: '#fdf8ed',
          100: '#f9edc9',
          200: '#f2da92',
          300: '#e8c45a',
          400: '#d4a843',
          500: '#c9942e',
          600: '#b88a2a',
          700: '#9a7223',
          800: '#7d5d1d',
          900: '#664c17',
        }
      }
    },
  },
  plugins: [],
};
