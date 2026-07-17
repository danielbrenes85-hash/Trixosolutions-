import type { Config } from 'tailwindcss';

export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        /* Official Brand Palette - Strict */
        'rosa-primary': '#F43F85',
        'magenta-deep': '#800060',
        'pink-soft': '#F0A2C5',
        'teal-brand': '#0094B6',
        'canvas-pink': '#F9E6EC',

        /* Aliases for compatibility */
        'rosa': '#F43F85',
        'fucsia': '#F43F85',
        'magenta': '#800060',
        'teal': '#0094B6',
        'cyan': '#0094B6',
        'purpura': '#800060',
      },
      fontFamily: {
        heading: ['ITC Avant Garde Gothic', 'Avant Garde', 'Century Gothic', 'system-ui', 'sans-serif'],
        body: ['Helvetica LT Std Light', 'Helvetica Neue', 'Helvetica', 'Arial', 'sans-serif'],
        sans: ['Helvetica LT Std Light', 'Helvetica Neue', 'Helvetica', 'Arial', 'sans-serif'],
        display: ['ITC Avant Garde Gothic', 'Avant Garde', 'Century Gothic', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'card': '1rem',
        'section': '1.5rem',
      },
      boxShadow: {
        'brand': '0 2px 8px rgba(0, 0, 0, 0.05)',
        'brand-hover': '0 8px 16px rgba(244, 63, 133, 0.12)',
      },
      transitionDuration: {
        'brand': '150ms',
      },
    },
  },
  plugins: [],
} satisfies Config;
