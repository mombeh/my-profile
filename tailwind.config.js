/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0f172a',
        foreground: '#f8fafc',
        primary: '#3b82f6',
        'primary-light': '#60a5fa',
        secondary: '#8b5cf6',
        accent: '#06b6d4',
        surface: '#1e293b',
        'surface-light': '#334155',
        'text-muted': '#94a3b8',
      },
    },
  },
  plugins: [],
}
