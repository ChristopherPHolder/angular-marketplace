import { Listing } from '@marketplace/entities/listing/model';

/** How much cheaper it is than before, in percent. */
export function savedOn({
  price,
  previousPrice,
}: Pick<Listing, 'price' | 'previousPrice'>): number {
  if (!previousPrice?.amount) return 0;
  return Math.max(
    0,
    Math.round((1 - price.amount / previousPrice.amount) * 100),
  );
}
