import { Clock, Duration, Effect } from 'effect';
import {
  type Bid,
  highestBid,
  lowestNextBid,
} from '@marketplace/entities/bid/model';
import {
  type Listing,
  isAuctionRunning,
} from '@marketplace/entities/listing/model';
import type { OpenMarket } from '@marketplace/server/open-market';
import type { Stage } from './stage';

/** So long after the last look, nobody is on the page any more. */
const STILL_THERE = Duration.toMillis('10 minutes');
/** Enough to see that it happens. Nobody should find the shelf empty. */
const SALES = 2;
const LEAVE = 2;

interface Interest {
  seen: number;
  /** What the others would pay at most. Somebody who tries the demo can win. */
  readonly most: number;
  sales: number;
}

/**
 * The others who want the same thing: they bid at an auction, or buy one of
 * several. Only while somebody looks, so a market doesn't change by itself.
 */
export function makeOthersLooking(stage: Stage) {
  const interests = new Map<string, Interest>();

  const plan = (
    market: OpenMarket,
    { id, saleMode }: Listing,
    [soonest, latest]: readonly [number, number],
  ): Effect.Effect<void> =>
    Effect.flatMap(stage.between(soonest, latest), (seconds) =>
      stage.later(
        keyOf(market, id),
        seconds,
        saleMode === 'auction' ? bid(market, id) : buy(market, id),
      ),
    );

  const stillWanted = Effect.fnUntraced(function* (
    market: OpenMarket,
    listingId: string,
  ) {
    const interest = interests.get(keyOf(market, listingId));
    const now = yield* Clock.currentTimeMillis;
    if (!interest || now - interest.seen >= STILL_THERE) return undefined;
    if (!(yield* stage.hub.isAnybodyIn(market.name))) return undefined;
    const listing = yield* listingOf(market, listingId);
    return listing && isWanted(listing, now)
      ? { interest, listing }
      : undefined;
  });

  const bid = Effect.fnUntraced(function* (
    market: OpenMarket,
    listingId: string,
  ) {
    const wanted = yield* stillWanted(market, listingId);
    if (wanted?.listing.saleMode !== 'auction') return;
    const { interest, listing } = wanted;
    const bids = yield* market.data.all('bid', { filters: { listingId } });
    const leading = highestBid(bids as readonly unknown[] as readonly Bid[]);
    const amount = leading
      ? lowestNextBid(higherOf(leading.amount, listing.price))
      : listing.price;
    if (amount.amount > interest.most) return;
    const bidder = yield* stage.somebody(market, [
      leading?.bidderId,
      yield* ownerOf(market, listing),
    ]);
    if (!bidder) return;
    yield* stage.create(
      market,
      'bid',
      { listingId, bidderId: bidder.id, amount },
      bidder,
    );
    yield* plan(market, listing, [12, 30]);
  });

  const buy = Effect.fnUntraced(function* (
    market: OpenMarket,
    listingId: string,
  ) {
    const wanted = yield* stillWanted(market, listingId);
    if (!wanted || wanted.interest.sales >= SALES) return;
    const { interest, listing } = wanted;
    const buyer = yield* stage.somebody(market, [
      yield* ownerOf(market, listing),
    ]);
    if (!buyer) return;
    const [address] = yield* market.data.all('address', {
      filters: { userId: buyer.id },
    });
    const { title, price, pictures, sellerId } = listing;
    const picture = pictures[0];
    yield* stage.create(
      market,
      'order',
      {
        buyerId: buyer.id,
        sellerId,
        addressId: address?.id ?? '',
        deliveryMode: 'parcel',
        lines: [{ listingId, listingName: title, quantity: 1, price, picture }],
      },
      buyer,
    );
    interest.sales++;
    yield* plan(market, listing, [35, 80]);
  });

  const seen = Effect.fnUntraced(function* (
    market: OpenMarket,
    listingId: string,
  ) {
    const key = keyOf(market, listingId);
    const now = yield* Clock.currentTimeMillis;
    const known = interests.get(key);
    if (known) known.seen = now;
    if (yield* stage.isPlanned(key)) return;
    const listing = yield* listingOf(market, listingId);
    if (!listing || !isWanted(listing, now)) return;
    // The limit stays, or a lot that many look at would cost more every time.
    if (!interests.has(key)) {
      const share = yield* stage.between(1.25, 1.7);
      const most = listing.price.amount * share;
      interests.set(key, { seen: now, most, sales: 0 });
    }
    yield* plan(market, listing, [8, 14]);
  });

  return {
    seen,
    /** They answer a real bid sooner than they would have bid themselves. */
    bidAgainst: Effect.fnUntraced(function* (
      market: OpenMarket,
      listingId: string,
    ) {
      yield* seen(market, listingId);
      const listing = yield* listingOf(market, listingId);
      if (listing) yield* plan(market, listing, [5, 10]);
    }),
    /** Where nobody looks at one lot, somebody bids for another one. */
    bidSomewhere: Effect.fnUntraced(function* (market: OpenMarket) {
      const all = (yield* market.data.all('listing')) as readonly unknown[];
      const now = yield* Clock.currentTimeMillis;
      const lots = (all as readonly Listing[]).filter((one) =>
        isAuctionRunning(one, new Date(now)),
      );
      // The first ones are those that others bid for before.
      const lot = yield* stage.pick(lots.slice(0, 20));
      if (lot) yield* seen(market, lot.id);
    }),
  };
}

function isWanted(listing: Listing, now: number): boolean {
  const { saleMode, status, per, quantity } = listing;
  if (saleMode === 'auction') return isAuctionRunning(listing, new Date(now));
  return (
    ['fixed-price', 'offers'].includes(saleMode) &&
    status === 'live' &&
    per === 'once' &&
    quantity > LEAVE
  );
}

const higherOf = <T extends { readonly amount: number }>(one: T, other: T) =>
  one.amount >= other.amount ? one : other;

const keyOf = ({ name }: OpenMarket, listingId: string) =>
  `${name} wants ${listingId}`;

export const listingOf = Effect.fnUntraced(function* (
  { data }: OpenMarket,
  id: unknown,
) {
  if (typeof id !== 'string') return undefined;
  const [found] = yield* data.find('listing', [id]);
  return found as unknown as Listing | undefined;
});

/** Nobody bids for what they sell. */
export const ownerOf = (
  { data }: OpenMarket,
  { sellerId }: Pick<Listing, 'sellerId'>,
) =>
  Effect.map(data.find('seller', [sellerId]), ([seller]) => seller?.['userId']);
