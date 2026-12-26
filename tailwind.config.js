/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      colors: {
        brand: {
          navy: '#07111f',
          'navy-2': '#0f172a',
          blue: '#1e3a8a',
          'blue-2': '#2563eb',
          gold: '#d4af37',
          'gold-2': '#f2cf63',
          purple: '#7c3aed',
          cyan: '#0ea5e9',
        },
      },
      boxShadow: {
        glass: '0 24px 80px rgba(15, 23, 42, 0.10)',
        'glass-dark': '0 28px 90px rgba(0, 0, 0, 0.45)',
        'glass-hover': '0 30px 90px rgba(15, 23, 42, 0.15)',
        royal: '0 20px 50px rgba(37, 99, 235, 0.25)',
        gold: '0 20px 50px rgba(212, 175, 55, 0.28)',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        orbit: {
          to: { transform: 'rotate(360deg)' },
        },
        floatY: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' },
        },
      },
      animation: {
        marquee: 'marquee 34s linear infinite',
        orbit: 'orbit 34s linear infinite',
        'orbit-reverse': 'orbit 26s linear infinite reverse',
        'logo-spin': 'orbit 8s linear infinite',
        float: 'floatY 4.8s ease-in-out infinite',
        shimmer: 'shimmer 6s linear infinite',
      },
    },
  },
  plugins: [],
};
