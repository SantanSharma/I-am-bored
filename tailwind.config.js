/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        'bubble-bg': '#f8fafc',
        'bubble-accent': '#e0e7ff',
        'soft-blue': '#6366f1',
        'soft-purple': '#a78bfa',
        'soft-pink': '#f472b6',
        'soft-green': '#4ade80',
      },
    },
  },
  plugins: [],
}

