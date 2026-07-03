/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: '#0f1117',
          raised: '#181c27',
          border: '#2a2f3d',
        },
        accent: {
          DEFAULT: '#2dd4bf',   // teal-400
          dim: '#0f766e',       // teal-700
          glow: '#99f6e4',      // teal-200
        },
        ink: {
          DEFAULT: '#f1f5f9',   // slate-100
          muted: '#94a3b8',     // slate-400
          faint: '#475569',     // slate-600
        },
      },
      fontFamily: {
        sans: ['Inter Variable', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      typography: (theme) => ({
        invert: {
          css: {
            '--tw-prose-body': theme('colors.ink.DEFAULT'),
            '--tw-prose-headings': theme('colors.ink.DEFAULT'),
            '--tw-prose-links': theme('colors.accent.DEFAULT'),
            '--tw-prose-code': theme('colors.accent.glow'),
          },
        },
      }),
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
