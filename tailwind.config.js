/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Base surfaces — near-black, layered for depth
        ink: {
          900: '#050506',
          800: '#0A0A0B',
          700: '#111114',
          600: '#17171B',
          500: '#1F1F24',
        },
        // Refined gold accent ramp
        gold: {
          50: '#FBF3D9',
          100: '#F5D67B',
          200: '#E8C25E',
          300: '#D4AF37',
          400: '#C9A227',
          500: '#A9861C',
          600: '#7C6114',
        },
        ivory: '#F5F2EA',
        muted: '#8A8578',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'ui-serif', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Fluid display sizes
        'fluid-sm': 'clamp(1.5rem, 1rem + 2vw, 2.25rem)',
        'fluid-md': 'clamp(2rem, 1.2rem + 3.5vw, 3.5rem)',
        'fluid-lg': 'clamp(2.75rem, 1.5rem + 6vw, 6rem)',
        'fluid-xl': 'clamp(3.5rem, 1.5rem + 9vw, 8.5rem)',
      },
      letterSpacing: {
        luxe: '0.18em',
      },
      boxShadow: {
        gold: '0 0 0 1px rgba(201,162,39,0.25), 0 8px 40px -12px rgba(201,162,39,0.35)',
        'gold-lg': '0 0 0 1px rgba(201,162,39,0.35), 0 20px 80px -20px rgba(201,162,39,0.45)',
        glass: 'inset 0 1px 0 0 rgba(255,255,255,0.06), 0 20px 60px -30px rgba(0,0,0,0.9)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(120deg, #F5D67B 0%, #C9A227 45%, #7C6114 100%)',
        'gold-text': 'linear-gradient(120deg, #FBF3D9 0%, #F5D67B 30%, #C9A227 70%, #E8C25E 100%)',
        'radial-fade': 'radial-gradient(60% 60% at 50% 0%, rgba(201,162,39,0.15) 0%, rgba(5,5,6,0) 70%)',
        'grain': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.35'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'pulse-gold': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '1' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        shimmer: 'shimmer 3s linear infinite',
        float: 'float 6s ease-in-out infinite',
        'pulse-gold': 'pulse-gold 3s ease-in-out infinite',
        marquee: 'marquee 40s linear infinite',
      },
      transitionTimingFunction: {
        luxe: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
