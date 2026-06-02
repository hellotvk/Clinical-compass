import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        clinical: {
          primary: '#0066cc',
          secondary: '#00cc66',
          danger: '#cc0000',
          warning: '#ffaa00',
          light: '#f0f4f8',
        }
      }
    },
  },
  plugins: [],
}
export default config
