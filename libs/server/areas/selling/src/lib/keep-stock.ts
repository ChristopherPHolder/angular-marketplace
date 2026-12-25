import { Effect } from 'effect';
import type { Listing } from '@marketplace/entities/listing/model';
import type { Order, OrderStatus } from '@marketplace/entities/order/model';
import type { AreaMarket, MarketChange } from '@marketplace/server/plugins';

/** A flat or an appointment is still there after somebody booked it. */
const KEPT_BY_COUNT: readonly Listing['saleMode'][] = [
  'rental',
  'booking',
  'contact',
];

type Stock = Pick<Listing, 'quantity' | 'status' | 'saleMode'>;
type Left = Partial<Pick<Listing, 'quantity' | 'status'>>;

/**
 * What is left once somebody ordered some. The very last one waits for its buyer
 * instead of being sold at once, because orders are cancelled as well.
 */
export function afterSale(
  { quantity, status, saleMode }: Stock,
  taken: number,
): Left | undefined {
  if (KEPT_BY_COUNT.includes(saleMode)) return undefined;
  const left = Math.max(0, quantity - taken);
  if (left) return { quantity: left };
  return {
    quantity: 0,
    ...(status === 'live' && quantity === 1 && { status: 'reserved' }),
  };
}

/** It is back on the shelf, and online if it only waited for this buyer. */
export function afterCancelling(
  { quantity, status, saleMode }: Stock,
  returned: number,
): Left | undefined {
  if (KEPT_BY_COUNT.includes(saleMode)) return undefined;
  return {
    quantity: quantity + returned,
    ...(status === 'reserved' && { status: 'live' }),
  };
}

/** Its buyer has it. Unless the seller put more on the shelf, it is gone. */
export function afterArrival({ quantity, status }: Stock): Left | undefined {
  return status === 'reserved' && !quantity ? { status: 'sold' } : undefined;
}

/** Follows an order through what the seller has left of everything in it. */
export const keepStock = Effect.fn('keepStock')(function* (
  { item, before }: MarketChange,
  market: AreaMarket,
) {
  const order = item as unknown as Order;
  if (order.deliveryMode === 'digital') return;
  const move = moveFor(before?.['status'] as OrderStatus | undefined, order);
  if (!move) return;
  const { data } = market;
  for (const { listingId, quantity } of order.lines) {
    const [found] = yield* data.find('listing', [listingId]);
    if (!found) continue;
    const listing = found as unknown as Listing;
    const left = move(listing, quantity);
    if (!left) continue;
    // Nobody did this on a page. It follows from the order.
    yield* data.change('listing', listingId, left, {});
    if (!before && !left.quantity && listing.quantity)
      yield* tellSeller(market, listing);
  }
});

function moveFor(before: OrderStatus | undefined, { status }: Order) {
  if (!before) return status === 'cancelled' ? undefined : afterSale;
  if (before === status) return undefined;
  if (status === 'cancelled') return afterCancelling;
  return status === 'delivered' ? afterArrival : undefined;
}

const tellSeller = Effect.fnUntraced(function* (
  { data, people }: AreaMarket,
  { title, sellerId }: Listing,
) {
  const [seller] = yield* data.find('seller', [sellerId]);
  const personId = seller?.['userId'];
  if (typeof personId !== 'string') return;
  yield* people.tell(personId, {
    topic: 'listing.sold-out',
    text: 'That was the last one: {title}',
    values: { title },
  });
});
