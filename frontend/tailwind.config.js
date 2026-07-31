/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: '#0b1120',
        panel: 'rgba(255,255,255,0.05)',
        accent: '#3b82f6',
        accent2: '#60a5fa'
      },
      backdropBlur: { xs: '2px' }
    },
  },
  plugins: [],
}
