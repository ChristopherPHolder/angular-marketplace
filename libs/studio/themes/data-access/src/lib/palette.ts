import {
  BasicColorName,
  STANDARD_COLORS,
  Theme,
  nightNameOf,
} from '@marketplace/core/theming/util';
import {
  READABLE_CONTRAST,
  contrastRatio,
  makeReadable,
  mix,
  readableTextOn,
} from '@marketplace/toolkit/colors';

export type Mood = 'light' | 'dark';
export type Palette = Readonly<Record<BasicColorName, string>>;

/** Where the colors around the main one start, before they take something of it. */
const GROUND: Readonly<Record<Mood, { back: string; ink: string }>> = {
  light: { back: '#ffffff', ink: '#16181d' },
  dark: { back: '#121419', ink: '#f2f3f6' },
};

/**
 * Every color a market needs, from its main one. All of them can be read by
 * everybody, whatever that one is: it gets darker or lighter where it has to.
 *
 * @param tint how much of the main color the others take, from 0 to 1
 */
export function paletteFrom(
  main: string,
  { mood = 'light', tint = 0.5 }: { mood?: Mood; tint?: number } = {},
): Palette {
  const { back, ink } = GROUND[mood];
  const background = mix(back, main, tint * (mood === 'dark' ? 0.08 : 0.03));
  const surface = mix(
    mix(back, ink, mood === 'dark' ? 0.06 : 0.03),
    main,
    tint * 0.09,
  );
  // Whichever is further from white and black decides for both.
  const hardest =
    contrastRatio(ink, background) < contrastRatio(ink, surface)
      ? background
      : surface;
  const readable = (color: string) => makeReadable(color, hardest);
  const text = readable(mix(ink, main, tint * 0.15));
  const primary = makeReadable(main, background, READABLE_CONTRAST.largeText);
  return {
    'color-primary': primary,
    'color-on-primary': readableTextOn(primary),
    'color-background': background,
    'color-surface': surface,
    'color-text': text,
    'color-text-muted': readable(mix(text, background, 0.4)),
    'color-border': mix(background, text, 0.18),
    'color-success': readable(STANDARD_COLORS['color-success']),
    'color-warning': readable(STANDARD_COLORS['color-warning']),
    'color-danger': readable(STANDARD_COLORS['color-danger']),
    'color-focus': primary,
  };
}

/** The same colors under their names for the night. */
export const forTheNight = (palette: Palette): Theme =>
  Object.fromEntries(
    Object.entries(palette).map(([name, color]) => [
      nightNameOf(name as BasicColorName),
      color,
    ]),
  );
