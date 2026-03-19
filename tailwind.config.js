/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        studio: {
          black:  '#080808',
          card:   '#111010',
          gold:   '#c9a84c',
          champagne: '#d4af6a',
          cream:  '#d6cfc4',
          muted:  '#8a8078',
        }
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body:    ['Inter', 'sans-serif'],
        mono:    ['Fira Code', 'monospace']
      },
      boxShadow: {
        'gold': '0 0 30px rgba(201, 168, 76, 0.20)',
        'gold-lg': '0 0 60px rgba(201, 168, 76, 0.30)',
        'card': '0 0 0 1px rgba(201, 168, 76, 0.10), 0 24px 60px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(201, 168, 76, 0.15)',
        'card-hover': '0 0 30px rgba(201, 168, 76, 0.15), 0 30px 70px rgba(0, 0, 0, 0.90)',
        'btn-primary': '0 0 20px rgba(201, 168, 76, 0.30)',
        'btn-primary-hover': '0 0 35px rgba(201, 168, 76, 0.50)',
        'btn-secondary-hover': '0 0 20px rgba(201, 168, 76, 0.20)',
      }
    },
  },
  plugins: [],
}
