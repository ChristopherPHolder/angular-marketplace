import { Options } from '@marketplace/core/configuration/util';

/** What a market can choose about a swiper. */
export interface SwiperOptions {
  /** Distance between the widgets. */
  readonly gap: 'none' | 'small' | 'medium' | 'large';
  /** How many are in view when there is room. */
  readonly perView: number;
  /** How many are in view in a narrow place. Part of the next one shows that there is more. */
  readonly perViewOnPhone: number;
  /** Show how many there are, and where you are. */
  readonly dots: boolean;
  /** Move on by itself after this many seconds. 0 is never. */
  readonly everySeconds: number;
}

export const SWIPER_DEFAULTS: SwiperOptions = {
  gap: 'medium',
  perView: 4,
  perViewOnPhone: 1.2,
  dots: true,
  everySeconds: 0,
};

/** Configuration may hold anything. What we can't use becomes the default. */
export function readSwiperOptions(options: Options): SwiperOptions {
  const defaults = SWIPER_DEFAULTS;
  return {
    gap: oneOf(
      options['gap'],
      ['none', 'small', 'medium', 'large'],
      defaults.gap,
    ),
    perView: between(1, options['perView'], 8, defaults.perView),
    perViewOnPhone: between(
      1,
      options['perViewOnPhone'],
      4,
      defaults.perViewOnPhone,
    ),
    dots: yesOrNo(options['dots'], defaults.dots),
    everySeconds: between(
      0,
      options['everySeconds'],
      30,
      defaults.everySeconds,
    ),
  };
}

/** In units of `--space`. */
export const GAPS: Readonly<Record<SwiperOptions['gap'], number>> = {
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
