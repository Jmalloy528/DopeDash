import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        ink: '#111114',
        shell: '#f3f2ef',
        brass: '#bd9a56',
        plum: '#3c1f36'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        display: ['"Playfair Display"', 'Georgia', 'serif']
      },
      boxShadow: {
        luxe: '0 20px 55px rgba(0, 0, 0, 0.13)'
      }
    }
  },
  plugins: []
};

export default config;
