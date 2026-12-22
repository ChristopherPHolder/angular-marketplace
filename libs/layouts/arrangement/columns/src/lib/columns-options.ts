import { Options } from '@marketplace/core/configuration/util';

/** What a market can choose about columns. */
export interface ColumnsOptions {
  /** Distance between the widgets. */
  readonly gap: 'none' | 'small' | 'medium' | 'large';
  /** How many a desktop shows next to each other. */
  readonly columns: number;
  /** Which column gets twice the room. */
  readonly split: 'equal' | 'first' | 'last';
  /** Draw a line between the columns. */
  readonly dividers: boolean;
  /** On a phone the last widget comes first, such as a picture beside a story. */
  readonly lastFirstOnPhone: boolean;
}

export const COLUMNS_DEFAULTS: ColumnsOptions = {
  gap: 'medium',
  columns: 2,
  split: 'equal',
  dividers: false,
  lastFirstOnPhone: false,
};

/** In units of `--space`. */
export const GAP_SIZES: Readonly<Record<ColumnsOptions['gap'], number>> = {
  none: 0,
  small: 2,
  medium: 4,
  large: 8,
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
    columns: whole(options['columns'], 1, 4, defaults.columns),
    split: oneOf(options['split'], ['equal', 'first', 'last'], defaults.split),
    dividers: yesOrNo(options['dividers'], defaults.dividers),
    lastFirstOnPhone: yesOrNo(
      options['lastFirstOnPhone'],
      defaults.lastFirstOnPhone,
    ),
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
