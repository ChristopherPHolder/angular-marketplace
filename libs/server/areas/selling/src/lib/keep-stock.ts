import { Effect, Semaphore } from 'effect';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { Listing, afterTaking } from '@marketplace/entities/listing/model';
import type {
  Order,
  OrderLine,
  OrderStatus,
} from '@marketplace/entities/order/model';
import { neverRunsOut } from '@marketplace/purchase/bag/util';
import {
  AreaMarket,
  MarketChange,
  forEachMarket,
} from '@marketplace/server/plugins';

/** A flat or an appointment is still there after somebody booked it. */
const STAYS: readonly Listing['saleMode'][] = ['rental', 'booking', 'contact'];

type Taken = Pick<OrderLine, 'quantity' | 'variant'>;
type Left = Partial<Pick<Listing, 'quantity' | 'status' | 'attributes'>>;
type Move = (listing: Listing, line: Taken) => Left | undefined;

/**
 * What is left once somebody ordered some. The very last one waits for its buyer
 * instead of being sold at once, because orders are cancelled as well.
 */
const afterSale: Move = (listing, { quantity, variant }) => {
  const left = afterTaking(listing, quantity, variant);
  const isOnlyOne = listing.status === 'live' && listing.quantity === 1;
  return {
    ...left,
    ...(!left.quantity && isOnlyOne && { status: 'reserved' }),
  };
};

/** It is back on the shelf, and online if it only waited for this buyer. */
export const afterCancelling: Move = (listing, { quantity, variant }) => ({
  ...afterTaking(listing, -quantity, variant),
  ...(listing.status === 'reserved' && { status: 'live' }),
});

/** Its buyer has it. Unless the seller put more on the shelf, it is gone. */
const afterArrival: Move = ({ quantity, status }) =>
  status === 'reserved' && !quantity ? { status: 'sold' } : undefined;

/**
 * Follows an order through what the seller has left of everything in it. Two
 * orders at once must not count from the same number.
 */
export const makeKeepStock = Effect.gen(function* () {
  const turnIn = yield* forEachMarket(() => Semaphore.make(1));
  return Effect.fnUntraced(function* (
    { kind, item, before }: MarketChange,
    market: AreaMarket,
  ) {
    if (kind !== 'order') return;
    const order = item as unknown as Order;
    const move = moveFor(before?.['status'] as OrderStatus | undefined, order);
    if (!move) return;
    const turn = yield* turnIn(market);
    yield* turn.withPermit(count(market, order, move));
  });
});

const count = Effect.fn('keepStock')(function* (
  market: AreaMarket,
  { lines }: Order,
  move: Move,
) {
  const { data } = market;
  const configuration = yield* market.configuration;
  for (const line of lines) {
    const [found] = yield* data.find('listing', [line.listingId]);
    const listing = found as unknown as Listing | undefined;
    if (!listing || !isCounted(listing, configuration)) continue;
    const left = move(listing, line);
    if (!left) continue;
    // Nobody did this on a page. It follows from the order.
    yield* data.change('listing', listing.id, left, {});
    if (move === afterSale && !left.quantity && listing.quantity)
      yield* tellSeller(market, listing);
  }
});

const isCounted = (listing: Listing, configuration: MarketConfiguration) =>
  !STAYS.includes(listing.saleMode) && !neverRunsOut(listing, configuration);

function moveFor(
  before: OrderStatus | undefined,
  { status }: Order,
): Move | undefined {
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
    link: 'selling/inventory',
  });
});
