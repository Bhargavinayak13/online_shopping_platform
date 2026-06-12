/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          500: '#3b82f6',
          600: '#2874f0',
          700: '#1a5fd4',
          800: '#1e40af',
        },
        accent: '#f59e0b',
      },
    },
  },
  plugins: [],
}
