import { Options } from '@marketplace/core/configuration/util';

/** What a market can choose about an even grid. */
export interface EvenGridOptions {
  /** Distance between the widgets. */
  readonly gap: 'none' | 'small' | 'medium' | 'large';
  /** The smallest a widget gets on a desktop, in pixels. */
  readonly minWidth: number;
  /** The most columns a desktop shows, however wide it is. */
  readonly maxColumns: number;
  /** How many columns a phone shows. */
  readonly phoneColumns: number;
  /** Stretch the widgets of a row to the same height. */
  readonly sameHeight: boolean;
}

export const EVEN_GRID_DEFAULTS: EvenGridOptions = {
  gap: 'medium',
  minWidth: 240,
  maxColumns: 4,
  phoneColumns: 2,
  sameHeight: true,
};

/** In units of `--space`. */
export const GAP_SIZES: Readonly<Record<EvenGridOptions['gap'], number>> = {
  none: 0,
  small: 2,
  medium: 4,
  large: 8,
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
    minWidth: whole(options['minWidth'], 120, 600, defaults.minWidth),
    maxColumns: whole(options['maxColumns'], 1, 8, defaults.maxColumns),
    phoneColumns: whole(options['phoneColumns'], 1, 3, defaults.phoneColumns),
    sameHeight: yesOrNo(options['sameHeight'], defaults.sameHeight),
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
