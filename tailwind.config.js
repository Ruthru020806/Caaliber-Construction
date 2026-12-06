/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#EAF4FF',
          100: '#D6E9FF',
          200: '#B0D2FF',
          300: '#7FB4F7',
          400: '#4A90E8',
          500: '#0B5ED7',
          600: '#0A52BE',
          700: '#08429A',
          800: '#06357C',
          900: '#003B73',
          950: '#022A52',
        },
        accent: {
          400: '#FFBE4D',
          500: '#F4A300',
          600: '#D98F00',
        },
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 30px rgba(11, 94, 215, 0.08)',
        card: '0 12px 40px -12px rgba(0, 59, 115, 0.18)',
        lift: '0 24px 60px -16px rgba(0, 59, 115, 0.28)',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, rgba(0,59,115,0.92) 0%, rgba(11,94,215,0.78) 55%, rgba(11,94,215,0.55) 100%)',
        'brand-gradient': 'linear-gradient(120deg, #0B5ED7 0%, #003B73 100%)',
      },
    },
  },
  plugins: [],
};
