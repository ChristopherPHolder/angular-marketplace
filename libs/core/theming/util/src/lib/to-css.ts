import { contrastRatio } from '@marketplace/toolkit/colors';
import { atNight, byDay, hasNight } from './night';
import { COLOR_NAMES, Theme } from './read-theme';

/**
 * A stylesheet with the theme as CSS variables. Only for what `readTheme()`
 * gave back: nothing is checked here.
 *
 * Colors for the night follow the device, unless the page says what somebody
 * chose: `<html data-appearance="day">` or `"night"`.
 */
export function toCss(theme: Theme): string {
  const day = byDay(theme);
  const variables = variablesOf(day);
  // Somebody's own wish for less movement wins from the market's taste.
  const stillness = theme.motion
    ? '@media (prefers-reduced-motion:reduce){:root{--motion:0s}}'
    : '';
  return [
    variables && `:root{${variables}}`,
    hasNight(theme) ? nightOf(theme) : '',
    stillness,
  ].join('');
}

function nightOf(theme: Theme): string {
  const night = atNight(theme);
  const colors = COLOR_NAMES.filter((name) => night[name]);
  const variables = variablesOf(
    Object.fromEntries(colors.map((name) => [name, night[name]])),
  );
  return (
    `@media (prefers-color-scheme:dark){:root:not([data-appearance=day]){${variables}}}` +
    `:root[data-appearance=night]{${variables}}`
  );
}

function variablesOf(theme: Theme): string {
  const variables = Object.entries(theme).map(
    ([name, value]) => `--${name}:${value}`,
  );
  // What the browser draws itself, such as a list to choose from, goes along.
  const background = theme['color-background'];
  if (background)
    variables.push(`color-scheme:${isDark(background) ? 'dark' : 'light'}`);
  return variables.join(';');
}

const isDark = (color: string) =>
  contrastRatio(color, '#ffffff') > contrastRatio(color, '#000000');
