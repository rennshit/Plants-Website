/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#F7F4EC',
          soft: '#FBF9F4',
          deep: '#EFE9DA',
        },
        sage: {
          50: '#F1F4EE',
          100: '#E1E8DA',
          200: '#C7D4BB',
          300: '#A8BB97',
          400: '#8CA478',
          500: '#728C5E',
          600: '#5A6F49',
          700: '#48593B',
        },
        olive: {
          DEFAULT: '#6E7449',
          dark: '#4C5133',
        },
        forest: {
          DEFAULT: '#324430',
          deep: '#243222',
        },
        stone: {
          100: '#F2F1EC',
          200: '#E4E2D8',
          300: '#CFCCBE',
          400: '#A9A594',
        },
      },
      fontFamily: {
        display: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      boxShadow: {
        soft: '0 4px 24px -6px rgba(50, 68, 48, 0.12)',
        card: '0 2px 12px -2px rgba(50, 68, 48, 0.10)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0, transform: 'translateY(8px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        growIn: {
          '0%': { opacity: 0, transform: 'scale(0.96)' },
          '100%': { opacity: 1, transform: 'scale(1)' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.5s ease-out both',
        growIn: 'growIn 0.4s ease-out both',
      },
    },
  },
  plugins: [],
}
