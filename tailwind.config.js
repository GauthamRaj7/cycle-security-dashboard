/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cycle: {
          bg: '#0F172A',
          panel: '#F8FAFC',
          panelDark: '#10161d',
          accent: '#10B981',
          danger: '#ef4444',
          textDark: '#1E293B',
          textMuted: '#7f8a96',
          border: '#10B981'
        }
      },
      fontFamily: {
        saira: ['"Saira Condensed"', 'sans-serif'],
        space: ['"Space Mono"', 'monospace'],
      },
      letterSpacing: {
        tightest: '-.05em',
        tighter: '-.02em',
        tight: '-.01em',
        normal: '0',
        wide: '.05em',
        wider: '.1em',
        widest: '.15em',
      }
    },
  },
  plugins: [],
}
