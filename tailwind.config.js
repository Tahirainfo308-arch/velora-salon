export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        burgundy: {
          DEFAULT: '#542536',
          dark: '#3E1A28',
          light: '#7A3E52',
        },
        ivory: '#F8F4EE',
        champagne: {
          DEFAULT: '#C6A477',
          light: '#E4D1B6',
          dark: '#A8875D',
        },
        rose: '#E8D5D2',
        charcoal: '#272323',
        flame: '#C40C0C',
        ember: '#FF6500',
        marigold: '#FF8A08',
        gold: '#FFC100',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 12px 30px -18px rgba(39, 35, 35, 0.24)',
        lift: '0 24px 60px -30px rgba(84, 37, 54, 0.35)',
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
