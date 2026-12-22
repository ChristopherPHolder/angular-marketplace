import {
  Options,
  PerScreen,
  Screen,
  forScreen,
} from '@marketplace/core/configuration/util';

/** What a market can choose about a swiper. */
export interface SwiperOptions {
  /** Distance between the widgets. */
  readonly gap: 'none' | 'small' | 'medium' | 'large';
  /** How many are in view. Part of the next one shows that there is more. */
  readonly perView: PerScreen<number>;
  /** Move on by itself after this many seconds. 0 is never. */
  readonly everySeconds: number;
}

export const SWIPER_DEFAULTS: SwiperOptions = {
  gap: 'medium',
  perView: { phone: 1.2, desktop: 4 },
  everySeconds: 0,
};

/** In units of `--space`. */
export const GAP_SIZES: Readonly<Record<SwiperOptions['gap'], number>> = {
  none: 0,
  small: 2,
  medium: 4,
  large: 8,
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
    perView: readPerView(options['perView']),
    everySeconds: whole(options['everySeconds'], 0, 30, defaults.everySeconds),
  };
}

/** One number for both screens, or one for each. */
function readPerView(value: unknown): PerScreen<number> {
  const defaults = SWIPER_DEFAULTS.perView;
  const read = (screen: Screen) => {
    const one =
      typeof value === 'object' && value !== null
        ? (value as Partial<Record<Screen, unknown>>)[screen]
        : value;
    return within(one, 1, 8, forScreen(defaults, screen));
  };
  return { phone: read('phone'), desktop: read('desktop') };
}

function oneOf<T extends string>(
  value: unknown,
  choices: readonly T[],
  otherwise: T,
): T {
  return choices.find((choice) => choice === value) ?? otherwise;
}

function whole(
  value: unknown,
  least: number,
  most: number,
  otherwise: number,
): number {
  return typeof value === 'number' && Number.isFinite(value)
    ? Math.min(most, Math.max(least, Math.round(value)))
    : otherwise;
}

function within(
  value: unknown,
  least: number,
  most: number,
  otherwise: number,
): number {
  return typeof value === 'number' && Number.isFinite(value)
    ? Math.min(most, Math.max(least, value))
    : otherwise;
}
