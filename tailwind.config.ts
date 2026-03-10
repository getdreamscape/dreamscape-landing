import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: '#0a0e27',
        'navy-light': '#111638',
        sky: '#4d9bff',
        'sky-dim': '#2563eb',
        teal: '#14b8a6',
      },
    },
  },
  plugins: [],
}

export default config
