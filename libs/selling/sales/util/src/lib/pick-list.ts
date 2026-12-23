import type { Order } from '@marketplace/entities/order/model';
import type { Picture } from '@marketplace/core/media/util';

/** One thing to take from the shelf, for all chosen orders at once. */
export interface PickedThing {
  readonly listingId: string;
  readonly name: string;
  readonly picture?: Picture;
  readonly quantity: number;
  /** Which orders it goes into, and how many each. */
  readonly goesTo: readonly {
    readonly number: string;
    readonly quantity: number;
  }[];
}

/** One walk through the store instead of one for each order. */
export function pickListOf(orders: readonly Order[]): readonly PickedThing[] {
  const things = new Map<string, PickedThing>();
  for (const { number, lines } of orders) {
    for (const { listingId, listingName, picture, quantity } of lines) {
      const known = things.get(listingId);
      things.set(listingId, {
        listingId,
        name: listingName,
        picture,
        quantity: (known?.quantity ?? 0) + quantity,
        goesTo: [...(known?.goesTo ?? []), { number, quantity }],
      });
    }
  }
  return [...things.values()].toSorted((one, other) =>
    one.name.localeCompare(other.name),
  );
}
