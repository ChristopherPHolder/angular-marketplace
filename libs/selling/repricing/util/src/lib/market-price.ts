import type { Listing } from '@marketplace/entities/listing/model';

/** What others ask for things of the same kind: half of them are between `low` and `high`. */
export interface MarketPrice {
  readonly low: number;
  readonly middle: number;
  readonly high: number;
  /** From how many listings of others. */
  readonly count: number;
}

/** By the id of a category. */
export type MarketPrices = Readonly<Record<string, MarketPrice>>;

/** Fewer than this are an accident, and no market. */
const ENOUGH = 3;

type Priced = Pick<
  Listing,
  'categoryId' | 'sellerId' | 'price' | 'status' | 'per'
>;

/**
 * The prices one seller competes with. Their own never count, or two of their
 * things would pull each other down.
 */
export function marketPrices(
  listings: readonly Priced[],
  sellerId: string,
): MarketPrices {
  const amounts = new Map<string, number[]>();
  for (const listing of listings) {
    if (listing.sellerId === sellerId || listing.status !== 'live') continue;
    const known = amounts.get(listing.categoryId) ?? [];
    amounts.set(listing.categoryId, [...known, listing.price.amount]);
  }
  return Object.fromEntries(
    [...amounts]
      .filter(([, prices]) => prices.length >= ENOUGH)
      .map(([category, prices]) => {
        const sorted = prices.toSorted((one, other) => one - other);
        return [
          category,
          {
            low: at(sorted, 0.25),
            middle: at(sorted, 0.5),
            high: at(sorted, 0.75),
            count: sorted.length,
          },
        ];
      }),
  );
}

function at(sorted: readonly number[], share: number): number {
  const place = (sorted.length - 1) * share;
  const below = sorted[Math.floor(place)];
  const above = sorted[Math.ceil(place)];
  return Math.round((below + (above - below) * (place % 1)) * 100) / 100;
}
