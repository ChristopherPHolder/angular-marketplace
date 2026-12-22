import {
  OptionsOf,
  defineOptions,
  distance,
  listOf,
  wholeNumber,
} from '@marketplace/core/layout/util';

/** Where a widget goes on a grid of twelve columns, counted from 1. */
const PLACE = defineOptions({
  column: wholeNumber({ standard: 1, min: 1, max: 12 }, 'Column'),
  row: wholeNumber({ standard: 1, min: 1, max: 100 }, 'Row'),
  width: wholeNumber({ standard: 12, min: 1, max: 12 }, 'Width'),
  height: wholeNumber({ standard: 2, min: 1, max: 20 }, 'Height'),
});

export type Place = OptionsOf<typeof PLACE>;

export const FREE_GRID_OPTIONS = defineOptions({
  gap: distance(),
  rowHeight: wholeNumber(
    { standard: 80, min: 20, max: 400 },
    'Height of a row, in pixels',
  ),
  places: listOf(
    PLACE,
    'Places',
    {
      item: 'Widget {number}',
      add: 'Place another widget',
      remove: 'Remove the last place',
    },
    placeBelow,
  ),
});

/** Where a new widget goes: under all others. */
export function placeBelow(places: readonly Place[]): Place {
  const row = Math.max(1, ...places.map(({ row, height }) => row + height));
  return { column: 1, row, width: 6, height: 2 };
}
