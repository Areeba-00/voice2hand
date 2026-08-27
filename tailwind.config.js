/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontSize: {
        'xs':   ['0.8125rem', { lineHeight: '1.25rem' }],
        'sm':   ['0.9375rem', { lineHeight: '1.6rem'  }],
        'base': ['1.0625rem', { lineHeight: '1.75rem' }],
        'lg':   ['1.1875rem', { lineHeight: '1.85rem' }],
        'xl':   ['1.375rem',  { lineHeight: '1.9rem'  }],
        '2xl':  ['1.75rem',   { lineHeight: '2.2rem'  }],
        '3xl':  ['2.25rem',   { lineHeight: '1.18'    }],
        '4xl':  ['2.875rem',  { lineHeight: '1.12'    }],
        '5xl':  ['3.6rem',    { lineHeight: '1.06'    }],
        '6xl':  ['4.5rem',    { lineHeight: '1.02'    }],
      },
      colors: {
        /* Warm daylight — the page itself */
        cream: {
          50:  '#fefdfb',
          100: '#faf8f3',
          200: '#f1eee7',
          300: '#e3ded3',
          400: '#b6ada0',
        },
        /* Warm near-black — never pure grey */
        ink: {
          950: '#221b16',
          900: '#3a2f26',
          800: '#4e4136',
          700: '#6b5b4c',
          600: '#877665',
          500: '#a29181',
        },
        /* Azure — the bright cyan-blue at the left of the logo */
        azure: {
          50:  '#e8f4ff',
          100: '#cde6ff',
          200: '#9dd1ff',
          300: '#63b6ff',
          400: '#2f99fb',
          500: '#0f80f5',
          600: '#0064db',
          700: '#0050b4',
          800: '#054290',
          900: '#0a3773',
        },
        /* Iris — the violet the logo sweeps into */
        iris: {
          50:  '#efecff',
          100: '#ded7ff',
          200: '#c0b2ff',
          300: '#9d87ff',
          400: '#7b5cfb',
          500: '#5e3bf0',
          600: '#4c26de',
          700: '#3f1eb6',
          800: '#351a93',
          900: '#2c1777',
        },
        /* Sage — "available", "on", growth */
        sage: {
          50:  '#eef5f0',
          100: '#d8e8de',
          200: '#b2d0bf',
          300: '#84b39c',
          400: '#57937b',
          500: '#3a7862',
          600: '#2c5f4e',
          700: '#244b3f',
          800: '#1d3b32',
        },
        /* Aliases so any stragglers still resolve */
        paper: {
          50: '#fefdfb', 100: '#faf8f3', 200: '#f1eee7', 300: '#e3ded3', 400: '#877665',
        },
        signal: {
          50: '#e8f4ff', 100: '#cde6ff', 200: '#9dd1ff', 300: '#63b6ff', 400: '#2f99fb',
          500: '#0f80f5', 600: '#0064db', 700: '#0050b4', 800: '#054290', 900: '#0a3773',
        },
        primary: {
          50: '#e8f4ff', 100: '#cde6ff', 200: '#9dd1ff', 300: '#63b6ff', 400: '#2f99fb',
          500: '#0f80f5', 600: '#0064db', 700: '#0050b4', 800: '#054290', 900: '#0a3773',
          950: '#07254d',
        },
        slate: {
          50: '#fbf6ef', 100: '#f5ebe0', 200: '#ecdcc9', 300: '#dcc5a9',
          400: '#a29181', 500: '#877665', 600: '#6b5b4c', 700: '#4e4136',
          800: '#3a2f26', 900: '#221b16', 950: '#1a1511',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans:    ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'blob': '2.5rem',
      },
      boxShadow: {
        'soft':  '0 2px 8px rgba(30, 34, 60, .05), 0 12px 32px rgba(30, 34, 60, .07)',
        'lift':  '0 4px 14px rgba(30, 34, 60, .08), 0 20px 48px rgba(30, 34, 60, .10)',
        'glow':  '0 6px 18px rgba(15, 128, 245, .30), 0 2px 6px rgba(76, 38, 222, .22)',
        'glow-lg': '0 10px 30px rgba(15, 128, 245, .38), 0 4px 12px rgba(76, 38, 222, .28)',
      },
      animation: {
        'float':      'float 7s ease-in-out infinite',
        'breathe':    'breathe 5s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-10px)' },
        },
        breathe: {
          '0%, 100%': { opacity: '.55', transform: 'scale(1)' },
          '50%':      { opacity: '.9',  transform: 'scale(1.04)' },
        },
      },
    },
  },
  plugins: [],
}
