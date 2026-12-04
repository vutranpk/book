/**
 * Single Source of Truth — Design Tokens for Tủ sách Phan Minh Thông
 * Loaded on: index.html, book-detail.html, design-system.html
 * Style: Swiss Condensed Editorial
 */
window.SITE_TOKENS = {
  colors: {
    canvas: '#F4F6F5',
    surface: '#FFFFFF',
    'surface-alt': '#EDF2EC',
    'surface-dark': '#0A1E45',
    'surface-dark-deep': '#051129',
    ink: '#0A2454',
    'ink-secondary': '#3B4D6B',
    'ink-muted': '#586A85',
    hairline: '#DCE3DF',
    accent: '#2F7D28',
    'accent-hover': '#23601D',
    'accent-soft': '#5BBC4A',
  },
  fonts: {
    display: ['Barlow', 'system-ui', 'sans-serif'],
    sans: ['Inter', 'system-ui', 'sans-serif'],
    serif: ['Barlow', 'system-ui', 'sans-serif'],
    script: ['Hurricane', 'cursive'],
  },
};

if (typeof tailwind !== 'undefined') {
  tailwind.config = {
    theme: {
      extend: {
        colors: window.SITE_TOKENS.colors,
        fontFamily: window.SITE_TOKENS.fonts,
        keyframes: {
          marquee: {
            '0%': { transform: 'translateX(0%)' },
            '100%': { transform: 'translateX(-50%)' },
          },
        },
        animation: {
          marquee: 'marquee 42s linear infinite',
        },
      },
    },
  };
}
