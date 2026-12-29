/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#F2FBFC',
          surface: '#FFFFFF',
          ink: '#123047',
          inkSoft: '#4B697A',
          inkFaint: '#7995A5',
          primary: '#087E8B',
          primaryDeep: '#075569',
          primaryLight: '#DDF5F3',
          accent: '#38BDF8',
          accentSoft: '#DDF4FF',
          danger: '#D1483A',
          dangerSoft: '#F8DDD8',
          line: '#CDE8E9',
        },
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
      borderRadius: {
        band: '2.5rem',
      },
      keyframes: {
        pulseLine: {
          '0%': { strokeDashoffset: '240' },
          '100%': { strokeDashoffset: '0' },
        },
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.35 },
        },
        drift: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -12px, 0)' },
        },
      },
      animation: {
        pulseLine: 'pulseLine 2.4s linear infinite',
        blink: 'blink 1.6s ease-in-out infinite',
        drift: 'drift 7s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
