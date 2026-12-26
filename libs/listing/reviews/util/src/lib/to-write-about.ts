import type { Order, OrderLine } from '@marketplace/entities/order/model';
import type { Review } from '@marketplace/entities/review/model';

/**
 * What somebody has at home and has said nothing about yet, the last bought
 * first. Two of the same are worth one review.
 */
export function toWriteAbout(
  orders: readonly Pick<Order, 'status' | 'placedAt' | 'lines'>[],
  written: readonly Pick<Review, 'listingId'>[],
): readonly OrderLine[] {
  const known = new Set(written.map(({ listingId }) => listingId));
  return orders
    .filter(({ status }) => status === 'delivered')
    .toSorted((a, b) => Date.parse(b.placedAt) - Date.parse(a.placedAt))
    .flatMap(({ lines }) => lines)
    .filter(({ listingId }) => {
      const isNew = !known.has(listingId);
      known.add(listingId);
      return isNew;
    });
}
