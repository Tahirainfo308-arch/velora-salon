export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        burgundy: {
          DEFAULT: '#760031',
          dark: '#4A001F',
          light: '#A43355',
        },
        ivory: '#FFF9F2',
        champagne: {
          DEFAULT: '#FEEC41',
          light: '#FFF6A8',
          dark: '#8A6A12',
        },
        rose: '#FFE3E1',
        charcoal: '#272323',
        plum: '#760031',
        crimson: '#D51C39',
        coral: '#FF6060',
        sunshine: '#FEEC41',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 12px 30px -18px rgba(39, 35, 35, 0.24)',
        lift: '0 24px 60px -30px rgba(118, 0, 49, 0.42)',
      },
      borderRadius: {
        control: '10px',
        card: '16px',
        panel: '18px',
      },
      maxWidth: {
        content: '1200px',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.45s ease-out both',
      },
    },
  },
  plugins: [],
}
