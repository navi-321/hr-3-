/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0E7F6E',
        'primary-hover': '#0FB898',
        accent: '#F59E0B',
        'accent-dim': 'rgba(245, 158, 11, 0.15)',
        surface: '#F0FAF8',
        'bg-deep': '#060D0C',
        'bg-card': '#0B1614',
        'bg-card-hover': '#111F1C',
        'border-subtle': 'rgba(255, 255, 255, 0.07)',
        'border-active': 'rgba(15, 184, 152, 0.5)',
        'text-muted': 'rgba(240, 250, 248, 0.55)',
        'text-dim': 'rgba(240, 250, 248, 0.3)',
        teal: {
          300: '#6EE7D4',
          400: '#2DD4BF',
          500: '#0FB898',
          600: '#0E7F6E',
          700: '#0A5F52',
        },
      },
      fontFamily: {
        sans: ['Sora', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
      animation: {
        'float-up': 'floatUp 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'card-reveal': 'cardReveal 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'amber-pulse': 'amberPulse 2.8s ease-in-out infinite',
        'dot-blink': 'dotBlink 1.6s ease-in-out infinite',
        'scan-line': 'scanLine 7s linear infinite',
        'gradient-shift': 'gradientShift 9s ease infinite',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-teal': 'linear-gradient(135deg, #0E7F6E 0%, #0FB898 100%)',
        'gradient-amber': 'linear-gradient(135deg, #0E7F6E 0%, #0FB898 50%, #F59E0B 100%)',
      },
      boxShadow: {
        'amber-sm': '0 0 8px rgba(245, 158, 11, 0.4)',
        'amber-md': '0 0 20px rgba(245, 158, 11, 0.3)',
        'teal-sm': '0 0 12px rgba(14, 127, 110, 0.5)',
        'teal-md': '0 4px 24px rgba(14, 127, 110, 0.35)',
        'card-hover': '0 8px 28px rgba(14, 127, 110, 0.22)',
      },
    },
  },
  plugins: [],
};