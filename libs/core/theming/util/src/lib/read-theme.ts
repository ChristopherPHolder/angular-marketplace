import { parseHex, readableTextOn } from '@marketplace/toolkit/colors';

/** Gives back what is safe to write into a stylesheet, or nothing. */
type Reader = (value: string) => string | undefined;

const matching =
  (pattern: RegExp): Reader =>
  (value) =>
    pattern.test(value) ? value : undefined;

/** Only hex, because the contrast of anything else can't be checked. */
const color: Reader = (value) =>
  value.startsWith('#') && parseHex(value) ? value : undefined;

/** Always with a unit: components calculate with it, and `calc()` can't add 0 to 4px. */
const length: Reader = (value) =>
  value === '0' ? '0px' : matching(/^\d*\.?\d+(px|rem|em)$/)(value);

/** Of the size people chose for all texts in their browser, never instead of it. */
const textSize: Reader = (value) => {
  const share = /^(\d{2,3}(?:\.\d+)?)%$/.exec(value)?.[1];
  return share && +share >= 85 && +share <= 130 ? value : undefined;
};

/** Between letters, and never so close that they run into each other. */
const tracking: Reader = (value) => {
  const em = /^(-?0?\.\d+|0)em$/.exec(value)?.[1];
  return em && Math.abs(+em) <= 0.1 ? value : undefined;
};

const time = matching(/^\d*\.?\d+m?s$/);

/** Names only. A font has to be on the page already; a theme can't load one. */
const fonts = matching(
  /^("[\w -]+"|'[\w -]+'|[\w-][\w -]*)(\s*,\s*("[\w -]+"|'[\w -]+'|[\w-][\w -]*))*$/,
);

/** Distances and a color, such as `0 2px 12px rgb(0 0 0 / 12%)`. */
const shadow = matching(
  /^(none|(inset|-?[\d.]+(px|rem|em)?|#[\da-f]{3,8}|rgba?\([\d\s.,%/]+\)|,|\s)+)$/i,
);

const COLORS = {
  'color-primary': color,
  'color-on-primary': color,
  'color-background': color,
  'color-surface': color,
  'color-text': color,
  'color-text-muted': color,
  'color-border': color,
  'color-success': color,
  'color-warning': color,
  'color-danger': color,
  'color-focus': color,
} as const satisfies Record<string, Reader>;

/** For markets with more than one color of their own. `colorsOf()` says what they are without. */
const FURTHER_COLORS = {
  'color-button': color,
  'color-on-button': color,
  'color-strong': color,
  'color-on-strong': color,
  'color-tint': color,
  'color-heading': color,
} as const satisfies Record<string, Reader>;

export type BasicColorName = keyof typeof COLORS;
export type ColorName = BasicColorName | keyof typeof FURTHER_COLORS;
export type NightName = `night-${ColorName}`;

export const COLOR_NAMES = [
  ...Object.keys(COLORS),
  ...Object.keys(FURTHER_COLORS),
] as readonly ColorName[];

/** Everything a market can choose, as listed in `docs/building.md`. */
const READERS = {
  ...COLORS,
  ...FURTHER_COLORS,
  ...(Object.fromEntries(
    COLOR_NAMES.map((name) => [`night-${name}`, color]),
  ) as Record<NightName, Reader>),
  radius: length,
  'radius-button': length,
  'radius-card': length,
  shadow,
  space: length,
  'font-body': fonts,
  'font-heading': fonts,
  'heading-tracking': tracking,
  'text-size': textSize,
  motion: time,
} as const satisfies Record<string, Reader>;

export type ThemeName = keyof typeof READERS;
export type Theme = Readonly<Partial<Record<ThemeName, string>>>;

export const THEME_NAMES = Object.keys(READERS) as readonly ThemeName[];

export interface ReadTheme {
  readonly theme: Theme;
  /** The names that were left out, for whoever wrote the theme. */
  readonly rejected: readonly string[];
}

/**
 * Keeps what the app knows and what is safe. Theme values come from outside and
 * end up in a stylesheet, so each has to look exactly like what it is for.
 */
export function readTheme(
  values: Readonly<Record<string, unknown>>,
): ReadTheme {
  const theme: Partial<Record<ThemeName, string>> = {};
  const rejected: string[] = [];
  for (const [name, value] of Object.entries(values)) {
    const safe =
      isThemeName(name) && typeof value === 'string'
        ? READERS[name](value.trim())
        : undefined;
    if (safe === undefined) rejected.push(name);
    else theme[name as ThemeName] = safe;
  }
  return { theme: withReadableButtons(theme), rejected };
}

/** A market that only picks its brand color still gets buttons people can read. */
function withReadableButtons(theme: Theme): Theme {
  const grounds = ['primary', 'button', 'strong'] as const;
  return grounds.reduce((all, name) => {
    const day = readable(all, `color-${name}`, `color-on-${name}`);
    return readable(day, `night-color-${name}`, `night-color-on-${name}`);
  }, theme);
}

function readable(theme: Theme, button: ThemeName, text: ThemeName): Theme {
  const color = theme[button];
  if (!color || theme[text]) return theme;
  return { ...theme, [text]: readableTextOn(color) };
}

function isThemeName(name: string): name is ThemeName {
  return Object.hasOwn(READERS, name);
}
