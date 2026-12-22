import { LayoutItem } from '@marketplace/core/layout/util';
import { Place } from './free-grid-options';

export interface PlacedItem {
  readonly item: LayoutItem;
  readonly place: Place;
}

/**
 * Gives every widget its place, and those without one a row of their own at the end.
 * Sorted the way people read, so the keyboard doesn't jump around the page.
 */
export function placeItems(
  items: readonly LayoutItem[],
  places: readonly Place[],
): readonly PlacedItem[] {
  const used = places.slice(0, items.length);
  const end = Math.max(1, ...used.map(({ row, height }) => row + height));
  return items
    .map((item, index) => ({
      item,
      place: places[index]
        ? keepInside(places[index])
        : {
            column: 1,
            row: end + (index - used.length) * 2,
            width: 12,
            height: 2,
          },
    }))
    .sort(
      (a, b) => a.place.row - b.place.row || a.place.column - b.place.column,
    );
}

/** A widget that would stick out of the grid becomes narrower. */
function keepInside(place: Place): Place {
  return { ...place, width: Math.min(place.width, 13 - place.column) };
}
