import { DateTime, Duration, Effect, Layer } from 'effect';
import { type Bid, highestBid } from '@marketplace/entities/bid/model';
import type { Listing } from '@marketplace/entities/listing/model';
import {
  AreaMarket,
  keptForEachMarket,
  lookAfterMarkets,
} from '@marketplace/server/plugins';
import type { Records } from '@marketplace/toolkit/storage';

/** So long a lot waits for its money. Then somebody else has the chance. */
export const KEPT_DAYS = 5;
/** Enough for whoever was away over the weekend to still make it. */
const REMIND_AFTER = 2;
/** Where whoever bid sees how it went. */
export const MY_BIDS = 'purchase/auctions/my-bids';
/** Nobody does this on a page. The time is up. */
const NOBODY = {};

/** Since when somebody can pay for what they won. */
interface Chance {
  readonly since: string;
  readonly isReminded?: boolean;
}

/**
 * Whoever won hears it once more, and then the lot goes to the one who bid
 * second. When they don't pay either, it is up to the seller again.
 */
export const lookAfterWinners = Effect.fn('lookAfterWinners')(function* (
  market: AreaMarket,
  chances: Records<Chance>,
) {
  const { modules } = yield* market.configuration;
  if (!modules.includes('purchase/auctions')) return;
  const now = yield* DateTime.now;
  const lots = (yield* market.data.all('listing', {
    filters: { status: 'reserved', saleMode: 'auction' },
  })) as unknown as readonly Listing[];
  const waiting = new Set<string>();
  for (const lot of lots) {
    const bids = (yield* market.data.all('bid', {
      filters: { listingId: lot.id },
    })) as unknown as readonly Bid[];
    // An earlier try may have had a winner as well.
    const [winner] = bids
      .filter(({ status }) => status === 'won')
      .toSorted((one, other) => other.placedAt.localeCompare(one.placedAt));
    if (!winner) continue;
    waiting.add(winner.id);
    const { since, isReminded } = chances.get(winner.id) ?? {};
    if (!since) {
      chances.set(winner.id, { since: DateTime.formatIso(now) });
      continue;
    }
    const days = Duration.toDays(
      DateTime.distance(DateTime.makeUnsafe(since), now),
    );
    if (days >= KEPT_DAYS) {
      // Half of it would leave a lot that nobody can pay.
      yield* Effect.uninterruptible(passOn(market, lot, winner, bids));
    } else if (days >= REMIND_AFTER && !isReminded) {
      chances.set(winner.id, { since, isReminded: true });
      yield* tellWhoCanPay(
        market.people,
        winner,
        'Still kept for you: {title}. Pay within {days} days, or somebody else gets it.',
        { title: lot.title, days: Math.ceil(KEPT_DAYS - days) },
      );
    }
  }
  // They paid, or the seller took it back.
  for (const [id] of chances.entries()) {
    if (!waiting.has(id)) chances.delete(id);
  }
});

const passOn = Effect.fnUntraced(function* (
  market: AreaMarket,
  { id, title, sellerId }: Listing,
  winner: Bid,
  bids: readonly Bid[],
) {
  const { data, people } = market;
  const next = nextAfter(winner, bids);
  yield* data.change('bid', winner.id, { status: 'lost' }, NOBODY);
  yield* next
    ? data.change('bid', next.id, { status: 'won' }, NOBODY)
    : data.change('listing', id, { status: 'expired' }, NOBODY);
  yield* people.tell(winner.bidderId, {
    topic: 'auction.lost',
    text: 'You didn’t pay in time, so this isn’t kept for you any more: {title}',
    values: { title },
    link: MY_BIDS,
  });
  if (next) {
    yield* tellWhoCanPay(
      people,
      next,
      'The winner didn’t pay, so it can be yours: {title}. Pay within {days} days.',
      { title, days: KEPT_DAYS },
    );
  }
  yield* tellSeller(
    market,
    sellerId,
    next
      ? 'The winner didn’t pay for {title}. Whoever bid second has the chance now.'
      : 'Nobody paid for {title}. It is offline, and you can try again.',
    { title },
  );
});

/** Only one of them has a second chance: after that it is too long ago. */
function nextAfter(winner: Bid, bids: readonly Bid[]): Bid | undefined {
  const others = bids.filter(
    ({ status, bidderId, endsAt }) =>
      status === 'lost' &&
      bidderId !== winner.bidderId &&
      endsAt === winner.endsAt,
  );
  const highest = highestBid(others);
  const isSecond = highest && highest.amount.amount > winner.amount.amount;
  return isSecond ? undefined : highest;
}

type Words = Readonly<Record<string, string | number>>;

export const tellWhoCanPay = (
  people: AreaMarket['people'],
  { id, bidderId }: Bid,
  text: string,
  values: Words,
) =>
  people.tell(bidderId, {
    topic: 'auction.won',
    text,
    values,
    tone: 'success',
    about: id,
    link: MY_BIDS,
    action: { label: 'Pay now', name: 'checkout.start', params: { bidId: id } },
  });

export const tellSeller = Effect.fnUntraced(function* (
  { data, people }: Pick<AreaMarket, 'data' | 'people'>,
  sellerId: string,
  text: string,
  values: Words,
) {
  const [seller] = yield* data.find('seller', [sellerId]);
  if (typeof seller?.['userId'] !== 'string') return;
  yield* people.tell(seller['userId'], {
    topic: 'auction.ended',
    text,
    values,
    link: 'selling/inventory',
  });
});

export const auctionWinners = Layer.unwrap(
  Effect.map(
    keptForEachMarket<Chance>('purchase/auction-winners'),
    (chancesIn) =>
      lookAfterMarkets({
        every: '10 minutes',
        what: 'winners who don’t pay',
        look: (market) =>
          Effect.flatMap(chancesIn(market), (chances) =>
            lookAfterWinners(market, chances),
          ),
      }),
  ),
);
