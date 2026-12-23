/**
 * OBSIDIAN — optional Tailwind CSS 4 compatibility configuration.
 *
 * Tailwind v4 is CSS-first. This file is NOT auto-loaded by Tailwind v4.
 * If your existing CSS already uses @config, it can load this file as a
 * legacy config. Otherwise keep it as an optional token reference:
 * the complete Nuxt UI theme lives in app.config.ts and works independently.
 *
 * Do not change the default Tailwind palette: Nuxt UI semantic colors
 * and its accessibility-aware variants continue to work as designed.
 */
import type { Config } from 'tailwindcss'

export default {
  theme: {
    extend: {
      colors: {
        obsidian: {
          50: '#f7f6fb',
          100: '#f0eef6',
          200: '#e2ddeb',
          300: '#bfb5d7',
          400: '#a39dbb',
          500: '#746b9b',
          600: '#514b70',
          700: '#383653',
          800: '#27263c',
          900: '#1b1b31',
          950: '#121225',
        },
      },
      borderRadius: {
        'obsidian-sm': '5px',
        obsidian: '10px',
        'obsidian-panel': '16px',
      },
      boxShadow: {
        'obsidian-panel': '0 1px 2px #23163b0a, 0 5px 18px #2e1d5510',
        'obsidian-panel-dark': '0 1px 2px #0003, 0 8px 24px #08061435',
        'obsidian-float': '0 10px 32px #20113920, 0 2px 6px #20113912',
        'obsidian-float-dark': '0 16px 44px #06050f88, 0 2px 8px #06050f66',
      },
      backgroundImage: {
        'obsidian-control-light': 'linear-gradient(180deg, #ffffff 0%, #f8f6fc 26%, #f2eff8 66%, #eeebf7 100%)',
        'obsidian-control-dark': 'linear-gradient(180deg, #383653 0%, #302e49 26%, #29283f 66%, #27263c 100%)',
      },
      transitionTimingFunction: {
        'obsidian-spring': 'cubic-bezier(.2,.8,.2,1)',
      },
    },
  },
} satisfies Omit<Config, 'content'>
