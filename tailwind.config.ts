import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    container: { center: true, padding: '1rem', screens: { '2xl': '1180px' } },
    extend: {
      colors: {
        sage: {
          DEFAULT: '#5C7A6B',
          light: '#A8C0AE',
          dark: '#3F5749',
        },
        cream: { DEFAULT: '#F7F3EC', surface: '#FFFEFB' },
        terracotta: {
          DEFAULT: '#C97755',
          deep: '#8E4F3A',
        },
        ink: '#1F2A22',
        muted: '#6B7268',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-fraunces)', 'Georgia', 'serif'],
      },
      borderRadius: { '2xl': '1rem', '3xl': '1.5rem' },
      boxShadow: { soft: '0 6px 24px -8px rgba(31,42,34,0.10)' },
      maxWidth: { content: '72rem' },
    },
  },
  plugins: [],
};
export default config;
