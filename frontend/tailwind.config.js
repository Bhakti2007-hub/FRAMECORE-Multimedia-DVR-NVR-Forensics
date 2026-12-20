/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        plum: '#160D18',
        'plum-alt': '#211624',
        burgundy: '#35152D',
        purple: '#63305D',
        burnt: '#E07836',
        ivory: '#F0D9C7',
        lavender: '#9A7895',
        ink: '#D9C9D6',
        borderline: '#493344',
        lightsurface: '#F3EAEF',
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        ws: '3px',
      },
    },
  },
  plugins: [],
};
