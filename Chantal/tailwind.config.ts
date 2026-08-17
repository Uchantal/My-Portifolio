import type { Config } from 'tailwindcss'

export default {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './Frontend/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: { ink: '#0d1b35', panel: '#172947', accent: '#e2a500', muted: '#d8d2c5' },
      fontFamily: { sans: ['var(--font-inter)', 'sans-serif'], display: ['var(--font-space)', 'sans-serif'] },
    },
  },
  plugins: [],
} satisfies Config
