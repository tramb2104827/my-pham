import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'Nunito', 'sans-serif'],
        body: ['var(--font-body)', 'Inter', 'sans-serif'],
      },
      colors: {
        blush: {
          50: '#fff5f7',
          100: '#ffe6ed',
          200: '#ffc8d7',
          300: '#ff9fba',
          400: '#ff709d',
          500: '#ff4a84',
        },
        cocoa: '#5c3f47',
      },
      boxShadow: {
        pastel: '0 20px 60px rgba(255, 112, 157, 0.15)',
      },
    },
  },
  plugins: [],
};

export default config;

