/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#fef8f1', // page background
        shell: '#f9f4ec', // quiet surfaces inside cards
        ink: '#1d1b17',
        cocoa: '#5c463f', // secondary text
        line: '#e6d0c8',
        rust: { DEFAULT: '#8f2409', dark: '#711a04' },
        lime: { DEFAULT: '#aff084', ink: '#23590f' }, // good scores
        blush: { DEFAULT: '#fcdcd2', line: '#f0c2b4' },
        rose: { DEFAULT: '#ffd9d8', ink: '#8c1d18' }, // bad scores
      },
      fontFamily: {
        display: ['Ultra', 'Rockwell', 'serif'],
        sans: ['"Fredoka Variable"', 'system-ui', 'sans-serif'],
        mono: ['"DM Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: { page: '69rem' },
    },
  },
  plugins: [],
}
