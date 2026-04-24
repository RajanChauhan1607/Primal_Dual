/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0c', // Deep black/gray gradient base
        surface: '#15151a',
        surfaceBorder: '#272730',
        primary: {
          500: '#3b82f6', // blue
          glow: 'rgba(59, 130, 246, 0.4)',
        },
        success: {
          500: '#22c55e', // green
          glow: 'rgba(34, 197, 94, 0.4)',
        },
        warning: {
          500: '#eab308', // yellow
          glow: 'rgba(234, 179, 8, 0.4)', 
        },
        danger: {
          500: '#ef4444', // red
          glow: 'rgba(239, 68, 68, 0.4)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['Fira Code', 'Monaco', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'glow-primary': '0 0 15px rgba(59, 130, 246, 0.5)',
        'glow-success': '0 0 15px rgba(34, 197, 94, 0.5)',
        'glow-warning': '0 0 15px rgba(234, 179, 8, 0.5)',
        'glow-danger': '0 0 15px rgba(239, 68, 68, 0.5)',
      }
    },
  },
  plugins: [],
}
