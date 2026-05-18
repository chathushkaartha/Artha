import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        paper: '#FAF9F6',
        ink: '#0F0F12',
        'ink-muted': '#5C5C66',
        'ink-faint': '#8A8A95',
        rule: '#E6E3DC',
        amber: {
          DEFAULT: '#D85427',
          soft: '#E26F44',
          glow: 'rgba(216, 84, 39, 0.18)',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        tightish: '-0.02em',
        wider: '0.08em',
        widest: '0.22em',
      },
      fontSize: {
        'mega': ['clamp(3.2rem, 9vw, 9rem)', { lineHeight: '0.98', letterSpacing: '-0.035em' }],
        'huge': ['clamp(2.4rem, 6vw, 5.6rem)', { lineHeight: '1.02', letterSpacing: '-0.025em' }],
        'big':  ['clamp(2rem, 4.5vw, 3.6rem)',  { lineHeight: '1.05', letterSpacing: '-0.02em' }],
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      animation: {
        'marquee': 'marquee 38s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%':   { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
