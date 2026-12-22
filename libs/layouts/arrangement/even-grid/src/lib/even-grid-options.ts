import { Options } from '@marketplace/core/configuration/util';

/** What a market can choose about an even grid. */
export interface EvenGridOptions {
  /** Distance between the widgets. */
  readonly gap: 'none' | 'small' | 'medium' | 'large';
  /** The smallest a widget gets when there is room for more, in pixels. */
  readonly minWidth: number;
  /** The most columns, however wide the page is. */
  readonly maxColumns: number;
  /** Stretch the widgets of a row to the same height. */
  readonly sameHeight: boolean;
  /** In a narrow place: two small columns, one, or a row to swipe. */
  readonly onPhone: 'grid' | 'stack' | 'swiper';
}

export const EVEN_GRID_DEFAULTS: EvenGridOptions = {
  gap: 'medium',
  minWidth: 240,
  maxColumns: 4,
  sameHeight: true,
  onPhone: 'grid',
};

/** Configuration may hold anything. What we can't use becomes the default. */
export function readEvenGridOptions(options: Options): EvenGridOptions {
  const defaults = EVEN_GRID_DEFAULTS;
  return {
    gap: oneOf(
      options['gap'],
      ['none', 'small', 'medium', 'large'],
      defaults.gap,
    ),
    minWidth: between(120, options['minWidth'], 600, defaults.minWidth),
    maxColumns: between(1, options['maxColumns'], 8, defaults.maxColumns),
    sameHeight: yesOrNo(options['sameHeight'], defaults.sameHeight),
    onPhone: oneOf(
      options['onPhone'],
      ['grid', 'stack', 'swiper'],
      defaults.onPhone,
    ),
  };
}

/** In units of `--space`. */
export const GAPS: Readonly<Record<EvenGridOptions['gap'], number>> = {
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
