import { READABLE_CONTRAST, contrastRatio } from '@marketplace/toolkit/colors';
import { Theme, ThemeName } from './read-theme';

export interface ContrastProblem {
  readonly color: ThemeName;
  readonly on: ThemeName;
  /** From 1 to 21. */
  readonly contrast: number;
  readonly needed: number;
}

/** What a market gets for a color it didn't choose. The same as in the app's `styles.scss`. */
const DEFAULTS = {
  'color-primary': '#1f5eff',
  'color-on-primary': '#ffffff',
  'color-background': '#ffffff',
  'color-surface': '#f5f6f8',
  'color-text': '#16181d',
  'color-text-muted': '#5b6270',
  'color-success': '#17703a',
  'color-warning': '#8a5300',
  'color-danger': '#b3261e',
  'color-focus': '#1f5eff',
} as const satisfies Theme;

type CheckedColor = keyof typeof DEFAULTS;

const { text, largeText: shape } = READABLE_CONTRAST;

const PAIRS: readonly (readonly [CheckedColor, CheckedColor, number])[] = [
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

/** What people with weaker eyesight couldn't read. Empty means it can be published. */
export function findContrastProblems(theme: Theme): readonly ContrastProblem[] {
  const colors = { ...DEFAULTS, ...theme };
  return PAIRS.flatMap(([color, on, needed]) => {
    const contrast = contrastRatio(colors[color], colors[on]);
    return contrast < needed ? [{ color, on, contrast, needed }] : [];
  });
}
