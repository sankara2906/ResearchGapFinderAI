/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,jsx,ts,tsx,html}'],
  theme: {
    extend: {
      colors: {
        primaryBg: '#060816',
        secondaryBg: '#0E1326',
        cardBg: 'rgba(255,255,255,0.05)',
        border: 'rgba(255,255,255,0.08)',
        accentPrimary: '#6C63FF',
        accentSecondary: '#00D4FF',
        highlight: '#A855F7',
        success: '#22C55E',
        warning: '#F59E0B',
        danger: '#EF4444',
      },
      backdropBlur: {
        xs: '4px',
        sm: '8px',
        md: '12px',
        lg: '20px',
      },
    },
  },
  plugins: [],
};
