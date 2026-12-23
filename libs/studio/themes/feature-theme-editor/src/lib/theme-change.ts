import { Theme, ThemeName } from '@marketplace/core/theming/util';

export interface ThemeChange {
  readonly name: ThemeName;
  /** Empty to give it back to the app. */
  readonly value: string;
}

export interface Choice {
  readonly value: string;
  readonly label: string;
}

/**
 * One of a few values of the theme. A market may have something of its own, and
 * keeps it until it chooses.
 */
export function choiceOf(
  theme: Theme,
  name: ThemeName,
  label: string,
  known: readonly Choice[],
  standard = known[0].value,
) {
  const value = theme[name] ?? standard;
  const options = known.some((one) => one.value === value)
    ? known
    : [{ value, label: 'As it is' }, ...known];
  return { name, label, value, options };
}
