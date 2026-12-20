/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        white: '#FFFFFF',
        black: '#201D18',
        slate: {
          50: '#FFFCF6',
          100: '#FFF7EA',
          200: '#F1E9DA',
          300: '#DED3BF',
          400: '#B4A895',
          500: '#8E8270',
          600: '#6B6152',
          700: '#51483D',
          800: '#3A342C',
          900: '#2A2620',
          950: '#221F1A',
        },
        /* Sunny coral accent. */
        brand: {
          50: '#FFF2EB',
          100: '#FFE1D4',
          200: '#FFC4AB',
          300: '#FF9F79',
          400: '#F87B50',
          500: '#EC6136',
          600: '#D84E28',
          700: '#B43D20',
          800: '#91331E',
          900: '#762B1D',
          950: '#3F150D',
        },
        /* Warm ochre highlight. */
        clay: {
          50: '#FFF8E8',
          100: '#FFEDC7',
          200: '#FFD98A',
          300: '#F7BE4F',
          400: '#EFA62E',
          500: '#D98A1E',
          600: '#B86D15',
          700: '#915413',
          800: '#764313',
          900: '#633913',
        },
      },
      boxShadow: {
        card: '0 1px 2px rgba(90, 60, 30, 0.04), 0 2px 6px rgba(90, 60, 30, 0.04)',
        'card-hover': '0 16px 36px -16px rgba(90, 60, 30, 0.20), 0 2px 4px rgba(90, 60, 30, 0.04)',
        modal: '0 26px 64px -14px rgba(70, 45, 20, 0.26)',
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(4px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in': {
          from: { opacity: '0', transform: 'translateX(16px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.3s ease-out both',
        'slide-in': 'slide-in 0.3s ease-out both',
        shimmer: 'shimmer 1.6s infinite',
      },
    },
  },
  plugins: [],
};
