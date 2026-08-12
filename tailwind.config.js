/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: '#0A0A0A',
        card: '#121212',
        cardBorder: '#222222',
        light: '#F5F5F0',
        cyber: '#39FF88',
        web: '#5B5CFB',
        dim: '#8E8E93',
      },
      fontFamily: {
        sans: ['Syne', 'Plus Jakarta Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'Space Mono', 'monospace'],
      },
      transitionTimingFunction: {
        'edit': 'cubic-bezier(0.76, 0, 0.24, 1)',
      }
    },
  },
  plugins: [],
}
