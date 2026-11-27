/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        homestay: {
          bg: '#FAFBF6',
          surface: '#E5E8CE',
          card: '#ffffff',
          primary: '#789575',
          primaryDark: '#5e775b',
          cta: '#737F58',
          ctaHover: '#5f6948',
          accent: '#E5E8CE',
          accentDark: '#c7cbac',
          muted: '#627060',
          border: '#d6dac0',
          text: '#222c21',
        },
        salon: {
          bg: '#ffffff',
          surface: '#fff9f5',
          card: '#ffffff',
          primary: '#ff6b35',
          primaryDark: '#e8551b',
          primaryLight: '#ff8a5c',
          accent: '#2b2d42',
          peach: '#ffe8dc',
          border: '#f0e6df',
          text: '#1a1817',
          muted: '#78716c',
        },
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', '"Times New Roman"', 'Times', 'serif'],
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
