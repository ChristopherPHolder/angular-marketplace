import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Bid, BidStatus } from '@marketplace/entities/bid/model';

/** Without what is worked out each time: names that follow from the rest. */
export type BidRecord = Omit<Bid, 'listingName' | 'bidderName'>;

/** What became of the highest one, and of the others. */
const AFTER: Readonly<Record<string, readonly [BidStatus, BidStatus]>> = {
  live: ['leading', 'outbid'],
  reserved: ['won', 'lost'],
  sold: ['paid', 'lost'],
};

/** Bids on the first day, the same ones every time the server starts. */
export function makeBids(
  demo: DemoStart,
  chance: Chance,
): readonly BidRecord[] {
  const lots = demo.world.listings.filter(
    ({ saleMode, status }) => saleMode === 'auction' && status in AFTER,
  );
  // Whoever tries the demo has something to pay.
  const toPay = lots.find(({ status }) => status === 'reserved');
  return lots
    .flatMap((lot) => {
      const { id: listingId, price, status } = lot;
      const endsAt = demo.auctionEnd(listingId);
      const [highest, others] = AFTER[status];
      // Whoever tries the demo is after a few lots, not after all of them.
      const isAfterIt = lot === toPay || chance.happens(0.25);
      const until = status === 'live' ? undefined : endsAt;
      // Every one higher and later than the one before.
      return count(demo.bidsOn(listingId), (position) => {
        const amount = Math.max(
          1,
          Math.round(price.amount * 0.94 ** (position - 1)),
        );
        const isHighest = position === 1;
        const bidder =
          isHighest && lot === toPay
            ? demo.world.people[0]
            : somebody(demo, chance, isAfterIt);
        return {
          status: isHighest ? highest : others,
          listingId,
          bidderId: bidder.id,
          amount: demo.money(amount),
          maximum:
            isHighest && chance.happens(0.4)
              ? demo.money(Math.ceil(amount * 1.2))
              : undefined,
          automatic: chance.happens(0.2),
          position,
          placedAt: demo.at(-position * 0.6 + chance.next() * 0.5, until),
          endsAt,
        };
      }).toReversed();
    })
    .map((bid, index) => ({ ...bid, id: `demo:${index + 1}` }));
}

/** Anybody, or anybody but the one most people sign in as. */
function somebody({ world }: DemoStart, chance: Chance, orFirst: boolean) {
  const person = world.somebody(chance);
  return orFirst || person !== world.people[0]
    ? person
    : chance.pick(world.people.slice(3));
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
