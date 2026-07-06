/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#FBF8F3',
          50: '#FFFDF9',
          100: '#FBF8F3',
          200: '#F4EEE3',
        },
        lavender: {
          50: '#F6F2FC',
          100: '#EDE6F8',
          200: '#DCCFF0',
          300: '#C4AEE4',
          400: '#A888D4',
          500: '#8C63C2',
          600: '#7549AC',
          700: '#5E3A8B',
        },
        gold: {
          DEFAULT: '#C9A24B',
          light: '#E4C878',
          dark: '#A9852F',
        },
        ink: {
          DEFAULT: '#2E2A44',
          soft: '#514B6E',
          muted: '#8A85A0',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(94, 58, 139, 0.18)',
        glow: '0 0 30px -4px rgba(228, 200, 120, 0.5)',
        card: '0 6px 30px -10px rgba(46, 42, 68, 0.15)',
      },
      backgroundImage: {
        'aurora':
          'radial-gradient(1200px 600px at 15% -10%, #EDE6F8 0%, transparent 55%), radial-gradient(900px 500px at 100% 0%, #F6EEDD 0%, transparent 50%), linear-gradient(180deg, #FFFDF9 0%, #FBF8F3 100%)',
        'gold-line':
          'linear-gradient(90deg, transparent, #C9A24B, transparent)',
      },
      keyframes: {
        twinkle: {
          '0%, 100%': { opacity: '0.2', transform: 'scale(0.8)' },
          '50%': { opacity: '1', transform: 'scale(1.1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        twinkle: 'twinkle 4s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
        'fade-up': 'fade-up 0.6s ease-out both',
      },
    },
  },
  plugins: [],
}
