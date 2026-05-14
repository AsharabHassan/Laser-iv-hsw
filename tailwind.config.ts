import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    container: { center: true, padding: '1rem', screens: { '2xl': '1180px' } },
    extend: {
      colors: {
        brand: {
          gold: '#C5A059',
          goldHover: '#B08D45',
          dark: '#111827',
          gray: '#F3F4F6',
          accent: '#E5E7EB',
        },
      },
      fontFamily: {
        sans: ['var(--font-lato)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      borderRadius: { '2xl': '1rem', '3xl': '1.5rem' },
      boxShadow: { soft: '0 6px 24px -8px rgba(17,24,39,0.10)' },
      maxWidth: { content: '72rem' },
    },
  },
  plugins: [],
};
export default config;
