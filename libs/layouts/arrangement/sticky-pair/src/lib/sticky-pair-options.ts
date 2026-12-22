import { Options } from '@marketplace/core/configuration/util';

/** What a market can choose about a pair of which one stays in view. */
export interface StickyPairOptions {
  /** Distance between the widgets. */
  readonly gap: 'none' | 'small' | 'medium' | 'large';
  /** Which one stays in view while the others scroll. */
  readonly sticky: 'first' | 'last';
  /** How much of the width it gets next to the others, in percent. */
  readonly share: number;
  /** How far from the top of the window it stops, in pixels. Leaves room for a sticky header. */
  readonly offset: number;
  /** In a narrow place, start with it pinned to the top. People can change that themselves. */
  readonly pinOnPhone: boolean;
}

export const STICKY_PAIR_DEFAULTS: StickyPairOptions = {
  gap: 'medium',
  sticky: 'first',
  share: 50,
  offset: 16,
  pinOnPhone: true,
};

/** Configuration may hold anything. What we can't use becomes the default. */
export function readStickyPairOptions(options: Options): StickyPairOptions {
  const defaults = STICKY_PAIR_DEFAULTS;
  return {
    gap: oneOf(
      options['gap'],
      ['none', 'small', 'medium', 'large'],
      defaults.gap,
    ),
    sticky: oneOf(options['sticky'], ['first', 'last'], defaults.sticky),
    share: between(25, options['share'], 75, defaults.share),
    offset: between(0, options['offset'], 200, defaults.offset),
    pinOnPhone: yesOrNo(options['pinOnPhone'], defaults.pinOnPhone),
  };
}

/** In units of `--space`. */
export const GAPS: Readonly<Record<StickyPairOptions['gap'], number>> = {
  none: 0,
  small: 2,
  medium: 4,
  large: 8,
};

const oneOf = <T>(value: unknown, choices: readonly T[], otherwise: T) =>
  choices.find((choice) => choice === value) ?? otherwise;

const between = (least: number, value: unknown, most: number, other: number) =>
  Number.isFinite(value)
    ? Math.min(most, Math.max(least, value as number))
    : other;

const yesOrNo = (value: unknown, otherwise: boolean) =>
  typeof value === 'boolean' ? value : otherwise;
