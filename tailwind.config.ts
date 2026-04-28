import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#050917',
        royal: '#0a1f4d',
        gold: '#d4af37',
        ivory: '#f5f3ed'
      },
      fontFamily: {
        arabic: ['"Noto Kufi Arabic"', 'sans-serif']
      },
      boxShadow: {
        glow: '0 0 80px rgba(212, 175, 55, 0.24)'
      }
    }
  },
  plugins: []
};

export default config;
