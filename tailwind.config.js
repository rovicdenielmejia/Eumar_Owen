/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#FBF8F2',
          100: '#F3EEE4',
          200: '#E4D9C8',
          300: '#C6B394',
          400: '#A3B58A',
          500: '#6E7A62',
          600: '#556048',
          700: '#3F4A36',
          800: '#2E3628',
          900: '#22281E',
          950: '#161A13',
        },
        pearl: {
          50: '#FFFcf7',
          100: '#FBF8F2',
          200: '#F3EEE4',
          300: '#E6D5C4',
          400: '#C6B394',
        },
        primary: 'var(--color-primary)',
        secondary: 'var(--color-secondary)',
        border: 'rgba(63, 74, 54, 0.16)',
        borderLight: 'rgba(63, 74, 54, 0.08)',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Outfit', 'Georgia', 'serif'],
      },
      boxShadow: {
        'soft': '0 10px 28px rgba(63, 74, 54, 0.08)',
        'soft-lg': '0 18px 40px rgba(63, 74, 54, 0.12)',
        'glow': '0 0 20px rgba(255, 255, 255, 0.4)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'float': 'float 3s ease-in-out infinite',
        'petal-fall': 'petalFall 8s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        petalFall: {
          '0%': { transform: 'translateY(-10px) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '1' },
          '100%': { transform: 'translateY(10px) rotate(180deg)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
