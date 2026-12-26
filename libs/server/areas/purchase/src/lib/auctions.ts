import { Clock, Effect, Layer } from 'effect';
import { Bid, BID_KIND, highestBid } from '@marketplace/entities/bid/model';
import { Listing, isAuctionRunning } from '@marketplace/entities/listing/model';
import { Conflict } from '@marketplace/server/http';
import {
  AreaMarket,
  MarketWish,
  beforeChanges,
  lookAfterMarkets,
} from '@marketplace/server/plugins';

/** People look at the clock while it runs out, so it can't take long. */
const EVERY = '5 seconds';
/** Nobody does this on a page. The time is up. */
const NOBODY = {};

/**
 * Whoever bid most gets the lot, and it is kept for them until they pay. One
 * nobody wanted goes offline, and its seller can try again.
 */
export const endAuctions = Effect.fn('endAuctions')(function* (
  market: AreaMarket,
) {
  const { modules } = yield* market.configuration;
  if (!modules.includes('purchase/auctions')) return;
  const now = new Date(yield* Clock.currentTimeMillis);
  const lots = (yield* market.data.all('listing', {
    filters: { status: 'live', saleMode: 'auction' },
  })) as unknown as readonly Listing[];
  for (const lot of lots) {
    if (!lot.endsAt || isAuctionRunning(lot, now)) continue;
    // Half of it would leave a lot without a winner, or a winner without a lot.
    yield* Effect.uninterruptible(endAuction(market, lot));
  }
});

const endAuction = Effect.fnUntraced(function* (
  market: AreaMarket,
  lot: Listing,
) {
  const { data } = market;
  const all = (yield* data.all('bid', {
    filters: { listingId: lot.id },
  })) as unknown as readonly Bid[];
  // Those from an earlier try were decided then.
  const bids = all.filter(BID_KIND.isOpen);
  const highest = highestBid(bids);
  for (const { id } of bids) {
    const status = id === highest?.id ? 'won' : 'lost';
    yield* data.change('bid', id, { status }, NOBODY);
  }
  const status = highest ? 'reserved' : 'expired';
  yield* data.change('listing', lot.id, { status }, NOBODY);
  yield* tellEverybody(market, lot, bids, highest);
});

/** Everybody once, however often they bid. */
const tellEverybody = Effect.fnUntraced(function* (
  { data, people }: AreaMarket,
  { title, sellerId }: Listing,
  bids: readonly Bid[],
  highest: Bid | undefined,
) {
  const values = { title };
  if (highest) {
    yield* people.tell(highest.bidderId, {
      topic: 'auction.won',
      text: 'You won: {title}. Pay now, and it is yours.',
      values,
      tone: 'success',
      about: highest.id,
      action: {
        label: 'Pay now',
        name: 'checkout.start',
        params: { bidId: highest.id },
      },
    });
  }
  const others = new Set(bids.map(({ bidderId }) => bidderId));
  others.delete(highest?.bidderId ?? '');
  for (const bidderId of others) {
    yield* people.tell(bidderId, {
      topic: 'auction.lost',
      text: 'Somebody else won: {title}',
      values,
    });
  }
  const [seller] = yield* data.find('seller', [sellerId]);
  if (typeof seller?.['userId'] !== 'string') return;
  yield* people.tell(seller['userId'], {
    topic: 'auction.ended',
    text: highest
      ? 'Your auction is over, and the winner can pay: {title}'
      : 'Nobody bid on this one: {title}. Try again with a lower price.',
    values,
  });
});

/** A page that was open for a while still has the button. */
const checkBid = Effect.fnUntraced(function* (
  { before, changes, by }: MarketWish,
  { data }: AreaMarket,
) {
  if (before || !changes) return;
  const [found] = yield* data.find('listing', [String(changes['listingId'])]);
  const lot = found as unknown as Listing | undefined;
  if (lot?.saleMode !== 'auction') return;
  if (!isAuctionRunning(lot, new Date(yield* Clock.currentTimeMillis))) {
    return yield* new Conflict({ message: 'This auction is over' });
  }
  if (by.sellerId === lot.sellerId) {
    return yield* new Conflict({ message: 'You can’t bid on your own lot' });
  }
});

/** What happens to auctions without anybody pressing a button, and what can't. */
export const auctions = Layer.merge(
  lookAfterMarkets({ every: EVERY, what: 'auctions', look: endAuctions }),
  beforeChanges('bid', checkBid),
);
