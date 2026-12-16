import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: 'var(--color-bg-primary)',
        rice: 'var(--color-bg-alt)',
        paper: 'var(--color-bg-paper)',
        safety: 'var(--color-bg-safety)',
        ink: {
          DEFAULT: 'var(--color-text-primary)',
          muted: 'var(--color-text-secondary)',
          soft: 'var(--color-text-tertiary)',
        },
        goji: {
          DEFAULT: 'var(--color-accent)',
          hover: 'var(--color-accent-hover)',
          tint: 'var(--color-accent-tint)',
        },
        gold: {
          DEFAULT: 'var(--color-gold)',
          muted: 'var(--color-gold-muted)',
        },
        border: {
          DEFAULT: 'var(--color-border)',
          strong: 'var(--color-border-strong)',
        },
      },
      fontFamily: {
        serif: [
          '"Noto Serif TC"',
          '"Songti TC"',
          '"PMingLiU"',
          '"PingFang HK"',
          'serif',
        ],
        sans: [
          '"Noto Sans TC"',
          '"PingFang HK"',
          '"PingFang TC"',
          '"Microsoft JhengHei"',
          '-apple-system',
          'BlinkMacSystemFont',
          'sans-serif',
        ],
      },
      maxWidth: {
        content: '75rem',
        narrow: '48rem',
      },
    },
  },
  plugins: [],
};

export default config;
