export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: { 900: '#123d4e', 800: '#174b5c', 700: '#1c6470', 600: '#187f82', 500: '#219496', 100: '#e3f3f0', 50: '#f4faf9' },
        ink: '#193d4d',
        line: '#e9eff0',
        field: '#dfe8e9',
        soft: '#829199',
        panel: '#f7fafb',
      },
      fontFamily: {
        sans: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      boxShadow: { soft: '0 8px 24px rgba(20,60,75,.045)' },
    },
  },
  plugins: [],
};
