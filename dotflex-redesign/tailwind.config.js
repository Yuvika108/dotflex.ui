export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'brand-cyan': '#C3B1E1', /* Pastel Lilac */
        'brand-sky': '#AEC6CF',  /* Pastel Blue */
        'brand-teal': '#BFFCC6', /* Pastel Mint */
        'brand-action': '#C3B1E1',
        'brand-accent': '#FFD1DC', /* Pastel Pink */
        'void-dark': '#000000',
        'glass-surface': 'rgba(0, 0, 0, 0.7)',
      },
      fontFamily: {
        sans: ['SF Pro Display', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['SF Pro Display', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      fontSize: {
        xs: ['1.02rem', { lineHeight: '1.36rem' }],
        sm: ['1.19rem', { lineHeight: '1.7rem' }],
        base: ['1.36rem', { lineHeight: '2.04rem' }],
        lg: ['1.53rem', { lineHeight: '2.38rem' }],
        xl: ['1.7rem', { lineHeight: '2.38rem' }],
        '2xl': ['2.04rem', { lineHeight: '2.72rem' }],
        '3xl': ['2.55rem', { lineHeight: '3.06rem' }],
        '4xl': ['3.06rem', { lineHeight: '3.4rem' }],
        '5xl': ['4.08rem', { lineHeight: '1' }],
        '6xl': ['5.1rem', { lineHeight: '1' }],
        '7xl': ['6.12rem', { lineHeight: '1' }],
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        'glass-glow': '0 8px 32px 0 rgba(0, 0, 0, 0.2), inset 0 0 0 1px rgba(255, 255, 255, 0.08)',
        'kinetic-glow': '0 0 40px rgba(32, 178, 170, 0.15), 0 0 80px rgba(15, 118, 110, 0.15)',
        'kinetic-hover': '0 0 50px rgba(32, 178, 170, 0.25), 0 0 100px rgba(15, 118, 110, 0.25)',
      },
      backdropBlur: {
        xs: '2px',
        glass: '24px',
      },
      animation: {
        'gradient-shift': 'gradientShift 15s ease infinite',
        'float': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 12s linear infinite',
      },
      keyframes: {
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
    },
  },
  plugins: [],
}
