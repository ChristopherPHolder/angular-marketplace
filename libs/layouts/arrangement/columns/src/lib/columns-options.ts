import { Options } from '@marketplace/core/configuration/util';

/** What a market can choose about columns. */
export interface ColumnsOptions {
  /** Distance between the widgets. */
  readonly gap: 'none' | 'small' | 'medium' | 'large';
  /** How many are next to each other when there is room. */
  readonly columns: number;
  /** Which column gets twice the room. */
  readonly split: 'equal' | 'first' | 'last';
  /** Draw a line between the columns. */
  readonly dividers: boolean;
  /** In a narrow place: below each other, the last on top, or a row to swipe. */
  readonly onPhone: 'stack' | 'last-first' | 'swiper';
}

export const COLUMNS_DEFAULTS: ColumnsOptions = {
  gap: 'medium',
  columns: 2,
  split: 'equal',
  dividers: false,
  onPhone: 'stack',
};

/** Configuration may hold anything. What we can't use becomes the default. */
export function readColumnsOptions(options: Options): ColumnsOptions {
  const defaults = COLUMNS_DEFAULTS;
  return {
    gap: oneOf(
      options['gap'],
      ['none', 'small', 'medium', 'large'],
      defaults.gap,
    ),
    columns: between(1, options['columns'], 4, defaults.columns),
    split: oneOf(options['split'], ['equal', 'first', 'last'], defaults.split),
    dividers: yesOrNo(options['dividers'], defaults.dividers),
    onPhone: oneOf(
      options['onPhone'],
      ['stack', 'last-first', 'swiper'],
      defaults.onPhone,
    ),
  };
}

/** In units of `--space`. */
export const GAPS: Readonly<Record<ColumnsOptions['gap'], number>> = {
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
