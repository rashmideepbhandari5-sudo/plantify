/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        moss: {
          50: '#f3f6f1',
          100: '#e3eadd',
          200: '#c6d5bb',
          300: '#a0b891',
          400: '#7a9a69',
          500: '#5b7d4c',
          600: '#45633a',
          700: '#374f30',
          800: '#2e4029',
          900: '#1f2c1c',
        },
        cream: '#f6f3ea',
        sand: '#ebe5d6',
        clay: '#c9643b',
        ink: '#1d211c',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
