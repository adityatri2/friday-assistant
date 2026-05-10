/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        friday: {
          primary: '#00d2ff',
          secondary: '#3a7bd5',
          accent: '#00f2fe',
          dark: '#0a0a0b',
          glass: 'rgba(255, 255, 255, 0.05)',
        }
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 8s linear infinite',
      }
    },
  },
  plugins: [],
}
