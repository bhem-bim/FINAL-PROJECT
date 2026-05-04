/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./App.tsx", "./app/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        taskflow: {
          50: '#eef2ff',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
        },
      },
      boxShadow: {
        'glass': '0 25px 50px -12px rgb(0 0 0 / 0.1)',
        'glass-xl': '0 35px 60px -12px rgb(0 0 0 / 0.15)',
        'neumorph': '8px 8px 16px #d1d9e6, -8px -8px 16px #f8f9fa',
      },
      animation: {
        'fadeIn': 'fadeIn 0.5s ease-out',
        'bounceLight': 'bounceLight 0.6s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}