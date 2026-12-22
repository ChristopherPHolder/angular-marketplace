import { Options } from '@marketplace/core/configuration/util';

/** What a market can choose about a masonry wall. */
export interface MasonryOptions {
  /** Distance between the widgets. */
  readonly gap: 'none' | 'small' | 'medium' | 'large';
  /** How wide a column is on a desktop at least, in pixels. */
  readonly columnWidth: number;
  /** How many columns a phone shows. */
  readonly phoneColumns: number;
  /** On a phone the first widget goes over the full width, above the columns. */
  readonly leadOnPhone: boolean;
}

export const MASONRY_DEFAULTS: MasonryOptions = {
  gap: 'medium',
  columnWidth: 280,
  phoneColumns: 2,
  leadOnPhone: true,
};

/** In units of `--space`. */
export const GAP_SIZES: Readonly<Record<MasonryOptions['gap'], number>> = {
  none: 0,
  small: 2,
  medium: 4,
  large: 8,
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
    columnWidth: whole(options['columnWidth'], 160, 600, defaults.columnWidth),
    phoneColumns: whole(options['phoneColumns'], 1, 2, defaults.phoneColumns),
    leadOnPhone: yesOrNo(options['leadOnPhone'], defaults.leadOnPhone),
  };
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

function yesOrNo(value: unknown, otherwise: boolean): boolean {
  return typeof value === 'boolean' ? value : otherwise;
}
