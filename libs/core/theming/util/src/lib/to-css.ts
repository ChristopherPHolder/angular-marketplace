import { Theme } from './read-theme';

/**
 * A stylesheet with the theme as CSS variables. Only for what `readTheme()`
 * gave back: nothing is checked here.
 */
export function toCss(theme: Theme): string {
  const variables = Object.entries(theme)
    .map(([name, value]) => `--${name}:${value}`)
    .join(';');
  if (!variables) return '';
  // Somebody's own wish for less movement wins from the market's taste.
  const stillness = theme.motion
    ? '@media (prefers-reduced-motion:reduce){:root{--motion:0s}}'
    : '';
  return `:root{${variables}}${stillness}`;
}
