/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f2fbf8',
          100: '#d2f6ea',
          200: '#a5ecd7',
          300: '#72ddbf',
          400: '#3fc7a2',
          500: '#20ab86',
          600: '#15876a',
          700: '#126c57',
          800: '#125546',
          900: '#10473a'
        }
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(255,255,255,0.04), 0 20px 45px rgba(15, 23, 42, 0.35)'
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        fadeIn: 'fadeIn 0.5s ease forwards'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        fadeIn: {
          from: { opacity: 0, transform: 'translateY(10px)' },
          to: { opacity: 1, transform: 'translateY(0)' }
        }
      }
    }
  },
  plugins: []
};
