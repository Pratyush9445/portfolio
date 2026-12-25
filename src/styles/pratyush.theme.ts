/**
 * Astryx theme for this site.
 * Edit, then run `npm run theme:build` to regenerate src/styles/theme/.
 * Token tuples are [light, dark].
 */
import { defineTheme } from '@astryxdesign/core/theme';

export const pratyushTheme = defineTheme({
  name: 'pratyush',
  typography: {
    scale: { base: 15, ratio: 1.2 },
    body: { family: 'Geist Variable', fallbacks: '"Geist Fallback", system-ui, sans-serif' },
    heading: { family: 'Geist Variable', fallbacks: '"Geist Fallback", system-ui, sans-serif' },
    code: { family: 'Geist Mono Variable', fallbacks: 'ui-monospace, SFMono-Regular, Menlo, monospace' },
  },
  radius: { base: 4, multiplier: 1 },
  motion: { fast: 160, medium: 360, ratio: 0.75 },
  tokens: {
    '--color-background-body': ['#ffffff', '#000000'],
    '--color-background-surface': ['#fafafa', '#080808'],
    '--color-background-card': ['#fafafa', '#080808'],
    '--color-background-popover': ['#ffffff', '#111111'],
    '--color-background-muted': ['#f4f4f5', '#111111'],
    '--color-background-inverted': ['#09090b', '#ffffff'],
    '--color-text-primary': ['#09090b', '#ffffff'],
    '--color-text-secondary': ['#52525b', '#a1a1aa'],
    '--color-text-disabled': ['#a1a1aa', '#52525b'],
    '--color-text-accent': ['#09090b', '#ffffff'],
    '--color-icon-primary': ['#09090b', '#ffffff'],
    '--color-icon-secondary': ['#52525b', '#a1a1aa'],
    '--color-icon-accent': ['#09090b', '#ffffff'],
    '--color-accent': ['#09090b', '#ffffff'],
    '--color-accent-muted': ['#f4f4f5', '#1a1a1a'],
    '--color-on-accent': ['#ffffff', '#000000'],
    '--color-neutral': ['#f4f4f5', '#161616'],
    '--color-border': ['#e4e4e7', '#222222'],
    '--color-border-emphasized': ['#a1a1aa', '#52525b'],
    '--color-border-control': ['#a1a1aa', '#52525b'],
    '--color-track': ['#e4e4e7', '#222222'],
    '--color-success': ['#15803d', '#4ade80'],
  },
});
