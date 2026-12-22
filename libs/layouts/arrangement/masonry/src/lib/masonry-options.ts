import { Options } from '@marketplace/core/configuration/util';

/** What a market can choose about a masonry wall. */
export interface MasonryOptions {
  /** Distance between the widgets. */
  readonly gap: 'none' | 'small' | 'medium' | 'large';
  /** How wide a column is at least when there is room, in pixels. */
  readonly columnWidth: number;
  /** In a narrow place: two columns below one large widget, two columns, or one. */
  readonly onPhone: 'lead-first' | 'two-columns' | 'stack';
}

export const MASONRY_DEFAULTS: MasonryOptions = {
  gap: 'medium',
  columnWidth: 280,
  onPhone: 'lead-first',
};

/** Configuration may hold anything. What we can't use becomes the default. */
export function readMasonryOptions(options: Options): MasonryOptions {
  const defaults = MASONRY_DEFAULTS;
  return {
    gap: oneOf(
      options['gap'],
      ['none', 'small', 'medium', 'large'],
      defaults.gap,
    ),
    columnWidth: between(
      160,
      options['columnWidth'],
      600,
      defaults.columnWidth,
    ),
    onPhone: oneOf(
      options['onPhone'],
      ['lead-first', 'two-columns', 'stack'],
      defaults.onPhone,
    ),
  };
}

/** In units of `--space`. */
export const GAPS: Readonly<Record<MasonryOptions['gap'], number>> = {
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
