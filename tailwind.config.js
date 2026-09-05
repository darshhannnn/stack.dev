/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      scale: {
        '101': '1.01',
        '102': '1.02',
        '103': '1.03',
      },
      keyframes: {
        'content-fade': {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'toast-in': {
          '0%': { opacity: '0', transform: 'translateY(8px) scale(0.96)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
      },
      animation: {
        'content-fade': 'content-fade 0.3s cubic-bezier(0.4, 0, 0.2, 1) both',
        'toast-in': 'toast-in 0.25s cubic-bezier(0.4, 0, 0.2, 1) both',
      },
    },
  },
  darkMode: 'class',
  plugins: [],
}

