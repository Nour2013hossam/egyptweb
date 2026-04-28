import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#050914',
        card: '#0d1730',
        gold: '#d5ab45',
        glow: '#87b5ff'
      },
      fontFamily: {
        sans: ['"IBM Plex Sans Arabic"', '"Cairo"', 'sans-serif']
      },
      boxShadow: {
        soft: '0 10px 40px rgba(0,0,0,0.35)',
        gold: '0 10px 40px rgba(213,171,69,0.35)'
      },
      backgroundImage: {
        'radial-luxury': 'radial-gradient(circle at 20% 10%, rgba(213,171,69,0.22), transparent 32%), radial-gradient(circle at 80% 18%, rgba(135,181,255,0.18), transparent 28%), linear-gradient(160deg, #04070f, #0a1734 52%, #04070f)'
      }
    }
  },
  plugins: []
};

export default config;
