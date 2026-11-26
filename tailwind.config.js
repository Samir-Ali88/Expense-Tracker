/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        accent: { DEFAULT: '#5B8CFF', deep: '#2F4FD8' },
        status: { good: '#34D399', warning: '#FBBF24', danger: '#F87171' },
        ink: { light: '#EAF0FF', muted: '#8A9BBF', dark: '#0A1128', darkMuted: '#4B5E82' },
      },
      borderRadius: { card: '20px', btn: '14px' },
      boxShadow: { glow: '0 8px 24px -4px rgba(91, 140, 255, 0.42)' },
    },
  },
  plugins: [],
};
