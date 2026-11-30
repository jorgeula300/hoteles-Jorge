/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#f4f6fb',
        line: '#d5dbec',
        ink: { DEFAULT: '#16245c', soft: '#4a5684', deep: '#0d1840' },
        post: { DEFAULT: '#c8102e', dark: '#a10c24', tint: '#fbe9ec' },
        stamp: '#e8b21c',
        seal: { DEFAULT: '#2a7a5a', tint: '#e5f2ec' },
      },
      fontFamily: {
        sans: ['Barlow', 'system-ui', 'sans-serif'],
        label: ['"Barlow Condensed"', 'Barlow', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        fade: { from: { opacity: '0.4' }, to: { opacity: '1' } },
        arrive: { from: { opacity: '0', transform: 'translateY(8px)' }, to: { opacity: '1', transform: 'none' } },
        stamp: {
          from: { opacity: '0', transform: 'scale(1.6) rotate(-4deg)' },
          to: { opacity: '1', transform: 'scale(1) rotate(-10deg)' },
        },
      },
      boxShadow: {
        card: '0 1px 2px rgb(22 36 92 / 0.06), 0 6px 18px -8px rgb(22 36 92 / 0.18)',
        lift: '0 2px 4px rgb(22 36 92 / 0.08), 0 16px 32px -12px rgb(22 36 92 / 0.28)',
      },
    },
  },
}
