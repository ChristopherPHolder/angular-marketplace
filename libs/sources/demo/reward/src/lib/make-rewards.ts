import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Reward } from '@marketplace/entities/reward/model';

/** Rewards on the first day, the same ones every time the server starts. */
export function makeRewards(
  demo: DemoStart,
  chance: Chance,
): readonly Reward[] {
  return count(60, (number) => {
    const status = chance.weighted({
      draft: 1,
      offered: 7,
      paused: 1,
      gone: 1,
    });
    return {
      id: `demo:${number}`,
      title: `${chance.pick(['Free delivery', 'A coffee at the counter', 'Ten off an order', 'A canvas bag'])} ${number}`,
      status,
      points: chance.between(1, 40) * 50,
      kind: chance.pick(['voucher', 'service', 'goods'] as const),
      stock: status === 'gone' ? 0 : chance.between(1, 500),
      redeemed: chance.between(0, 300),
      endsAt: chance.happens(0.3) ? demo.at(chance.between(5, 200)) : undefined,
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
