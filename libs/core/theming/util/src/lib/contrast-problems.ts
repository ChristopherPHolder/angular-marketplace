import { READABLE_CONTRAST, contrastRatio } from '@marketplace/toolkit/colors';
import { atNight, byDay, hasNight } from './night';
import { BasicColorName, ColorName, Theme } from './read-theme';

/** One color on another one, as people see them together. */
export interface Contrast {
  readonly color: ColorName;
  readonly on: ColorName;
  /** From 1 to 21. */
  readonly contrast: number;
  readonly needed: number;
}

export interface ContrastProblem extends Contrast {
  /** Only people whose device is dark have it. */
  readonly atNight?: true;
}

/** What a market gets for a color it didn't choose. The same as in the app's `styles.scss`. */
export const STANDARD_COLORS = {
  'color-primary': '#1f5eff',
  'color-on-primary': '#ffffff',
  'color-background': '#ffffff',
  'color-surface': '#f5f6f8',
  'color-text': '#16181d',
  'color-text-muted': '#5b6270',
  'color-border': '#d5d9e0',
  'color-success': '#17703a',
  'color-warning': '#8a5300',
  'color-danger': '#b3261e',
  'color-focus': '#1f5eff',
} as const satisfies Record<BasicColorName, string>;

/** Every color as people see it. Those a market doesn't have are like one it has. */
export function colorsOf(theme: Theme): Readonly<Record<ColorName, string>> {
  const colors = { ...STANDARD_COLORS, ...theme };
  return {
    'color-button': colors['color-primary'],
    'color-on-button': colors['color-on-primary'],
    'color-strong': colors['color-text'],
    'color-on-strong': colors['color-background'],
    'color-tint': colors['color-surface'],
    'color-heading': colors['color-text'],
    ...colors,
  };
}

const { text, largeText: shape } = READABLE_CONTRAST;

const PAIRS: readonly (readonly [ColorName, ColorName, number])[] = [
  ['color-on-primary', 'color-primary', text],
  ['color-text', 'color-background', text],
  ['color-text', 'color-surface', text],
  ['color-text-muted', 'color-background', text],
  ['color-text-muted', 'color-surface', text],
  ['color-success', 'color-background', text],
  ['color-warning', 'color-background', text],
  ['color-danger', 'color-background', text],
  ['color-primary', 'color-background', shape],
  ['color-focus', 'color-background', shape],
];

/** Only where a market chose the second one: otherwise it is a pair from above. */
const FURTHER_PAIRS: typeof PAIRS = [
  ['color-on-button', 'color-button', text],
  ['color-on-strong', 'color-strong', text],
  ['color-text', 'color-tint', text],
];

/** Every color that has to be read or seen on another one, by day. */
export function contrastsOf(theme: Theme): readonly Contrast[] {
  const colors = colorsOf(theme);
  const further = FURTHER_PAIRS.filter(([, on]) => theme[on]);
  return [...PAIRS, ...further].map(([color, on, needed]) => ({
    color,
    on,
    contrast: contrastRatio(colors[color], colors[on]),
    needed,
  }));
}

/** What people with weaker eyesight couldn't read. Empty means it can be published. */
export function findContrastProblems(theme: Theme): readonly ContrastProblem[] {
  const isHard = ({ contrast, needed }: Contrast) => contrast < needed;
  const night = hasNight(theme) ? contrastsOf(atNight(theme)) : [];
  return [
    ...contrastsOf(byDay(theme)).filter(isHard),
    ...night.filter(isHard).map((one) => ({ ...one, atNight: true as const })),
  ];
}
