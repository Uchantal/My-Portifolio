import type { Config } from 'tailwindcss'

export default {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './Frontend/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: { ink: '#080b0a', panel: '#101512', accent: '#43e08f', muted: '#9ba6a0' },
      fontFamily: { sans: ['var(--font-inter)', 'sans-serif'], display: ['var(--font-space)', 'sans-serif'] },
    },
  },
  plugins: [],
} satisfies Config
