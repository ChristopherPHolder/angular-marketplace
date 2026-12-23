import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance, AUCTION_SALES } from '@marketplace/sources/made-up/world';
import type { Bidder } from '@marketplace/entities/bidder/model';

/** Without what is worked out each time: names that follow from the rest. */
export type BidderRecord = Omit<Bidder, 'userName' | 'saleName'>;

/** Bidders on the first day, the same ones every time the server starts. */
export function makeBidders(
  demo: DemoStart,
  chance: Chance,
): readonly BidderRecord[] {
  return count(120, (number) => {
    const status = chance.weighted({
      approved: 8,
      registered: 2,
      refused: 1,
      blocked: 1,
    });
    const bids =
      status === 'approved' ? Math.round(chance.mostlyLow(0, 30)) : 0;
    return {
      id: `demo:${number}`,
      status,
      paddle: `A-${100 + number}`,
      userId: demo.world.somebody(chance).id,
      saleId: `demo:${((number - 1) % AUCTION_SALES.length) + 1}`,
      way: chance.pick(['online', 'room', 'phone', 'written'] as const),
      limit: chance.happens(0.5)
        ? demo.money(chance.between(3, 90) * 100)
        : undefined,
      depositPaid: chance.happens(0.6),
      bids,
      won: Math.min(bids, chance.between(0, 3)),
      registeredAt: demo.at(-chance.between(1, 40)),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
