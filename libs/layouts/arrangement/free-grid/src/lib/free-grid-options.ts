import { Options } from '@marketplace/core/configuration/util';

/** What a market can choose about a free grid. */
export interface FreeGridOptions {
  /** Distance between the widgets. */
  readonly gap: 'none' | 'small' | 'medium' | 'large';
  /** How high a row is at least, in pixels. */
  readonly rowHeight: number;
  /** Where each widget goes on a desktop, in the order of the widgets. */
  readonly places: readonly Place[];
}

/** A widget's place on a grid of twelve columns, counted from 1. */
export interface Place {
  readonly column: number;
  readonly row: number;
  readonly width: number;
  readonly height: number;
}

export const FREE_GRID_DEFAULTS: FreeGridOptions = {
  gap: 'medium',
  rowHeight: 80,
  places: [],
};

/** Configuration may hold anything. What we can't use becomes the default. */
export function readFreeGridOptions(options: Options): FreeGridOptions {
  const defaults = FREE_GRID_DEFAULTS;
  return {
    gap: oneOf(
      options['gap'],
      ['none', 'small', 'medium', 'large'],
      defaults.gap,
    ),
    rowHeight: between(20, options['rowHeight'], 400, defaults.rowHeight),
    places: readPlaces(options['places']),
  };
}

/** In units of `--space`. */
export const GAPS: Readonly<Record<FreeGridOptions['gap'], number>> = {
  none: 0,
  small: 2,
  medium: 4,
  large: 8,
};

function readPlaces(value: unknown): readonly Place[] {
  return Array.isArray(value) ? value.map(readPlace) : [];
}

/** Never sticks out of the grid: a widget that is too wide becomes narrower. */
function readPlace(value: Partial<Record<keyof Place, unknown>> | null): Place {
  const column = between(1, value?.column, 12, 1);
  return {
    column,
    row: between(1, value?.row, 100, 1),
    width: between(1, value?.width, 13 - column, 13 - column),
    height: between(1, value?.height, 20, 2),
  };
}

const oneOf = <T>(value: unknown, choices: readonly T[], otherwise: T) =>
  choices.find((choice) => choice === value) ?? otherwise;

const between = (least: number, value: unknown, most: number, other: number) =>
  Number.isFinite(value)
    ? Math.min(most, Math.max(least, value as number))
    : other;
