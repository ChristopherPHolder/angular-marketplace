import type { DemoMarket } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Payout } from '@marketplace/entities/payout/model';

/** Without what is worked out each time: names and sums that follow from the rest. */
export type PayoutRecord = Omit<Payout, 'sellerName' | 'fees' | 'amount'>;

/** Payouts on the first day, the same ones every time the server starts. */
export function makePayouts(
  demo: DemoMarket,
  chance: Chance,
): readonly PayoutRecord[] {
  return count(80, (number) => {
    const seller = demo.world.sellers[number % 3 ? 0 : number % 60];
    const month = Math.ceil(number / 2);
    const orders = chance.between(2, 40);
    const isRecent = month < 2;
    return {
      id: `demo:${number}`,
      status: isRecent
        ? chance.pick(['scheduled', 'held', 'sent'] as const)
        : chance.weighted({ paid: 20, failed: 1 }),
      reference: `U-${2_000 + number}`,
      sellerId: seller.id,
      gross: demo.money(orders * chance.between(20, 160)),
      orders,
      accountText: `Account ending in 0${100 + (number % 9)}`,
      speed: chance.happens(0.2) ? ('instant' as const) : ('standard' as const),
      from: demo.at(-month * 14 - 14),
      to: demo.at(-month * 14),
      createdAt: demo.at(-month * 14 + 2),
      arrivesAt: isRecent ? demo.at(2) : undefined,
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
