import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './sections/**/*.{js,ts,jsx,tsx}',
    './data/**/*.{js,ts}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#030712',
        surface: '#0f172a',
        border: '#1f2937',
        muted: '#94a3b8',
        accent: '#7c3aed',
        accentSoft: '#a78bfa',
        text: '#e2e8f0',
        heading: '#f8fafc',
      },
      boxShadow: {
        glow: '0 20px 80px rgba(124, 58, 237, 0.16)',
      },
      backgroundImage: {
        'hero-radial': 'radial-gradient(circle at top, rgba(124, 58, 237, 0.2), transparent 36%), radial-gradient(circle at 20% 20%, rgba(59, 130, 246, 0.15), transparent 22%)',
      },
    },
  },
  plugins: [],
};

export default config;
