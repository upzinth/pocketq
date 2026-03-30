import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        background: '#07111f',
        foreground: '#f7fbff',
        card: '#0d1728',
        border: '#1f3047',
        brand: '#5eead4',
        accent: '#60a5fa',
        muted: '#94a3b8'
      },
      boxShadow: {
        glow: '0 20px 80px rgba(96, 165, 250, 0.18)'
      },
      backgroundImage: {
        grid: 'radial-gradient(circle at center, rgba(148,163,184,0.15) 1px, transparent 1px)'
      }
    }
  },
  plugins: []
};

export default config;
