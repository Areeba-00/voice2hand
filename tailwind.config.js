/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Yahan hum ne original default size se sirf +2px ka izafa kiya hai (pichle wale se -2px kam)
      fontSize: {
        'xs': ['0.875rem', { lineHeight: '1.25rem' }],  /* 14px */
        'sm': ['1rem', { lineHeight: '1.5rem' }],       /* 16px */
        'base': ['1.125rem', { lineHeight: '1.75rem' }],  /* 18px */
        'lg': ['1.25rem', { lineHeight: '1.75rem' }],   /* 20px */
        'xl': ['1.375rem', { lineHeight: '1.75rem' }],  /* 22px */
        '2xl': ['1.625rem', { lineHeight: '2rem' }],     /* 26px */
        '3xl': ['2rem', { lineHeight: '2.25rem' }],      /* 32px */
        '4xl': ['2.375rem', { lineHeight: '2.5rem' }],   /* 38px */
        '5xl': ['3.125rem', { lineHeight: '1' }],        /* 50px */
      },
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
          950: '#172554',
        },
        slate: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#020617',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
}