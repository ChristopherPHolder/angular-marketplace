import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Promotion } from '@marketplace/entities/promotion/model';

/** Without what is worked out each time: names that follow from the rest. */
export type PromotionRecord = Omit<Promotion, 'sellerName'>;

/** Promotions on the first day, the same ones every time the server starts. */
export function makePromotions(
  demo: DemoStart,
  chance: Chance,
): readonly PromotionRecord[] {
  return demo.world.promotions.map(({ id, name }, index) => {
    const kind = chance.weighted({
      percentage: 4,
      amount: 3,
      'free-delivery': 2,
      bundle: 1,
      reward: 1,
    });
    const status = chance.weighted({
      active: 6,
      planned: 2,
      paused: 1,
      ended: 2,
      draft: 1,
    });
    return {
      id,
      name,
      status,
      // The market itself gives every fifth, and the seller people sign in as most of the others.
      sellerId:
        index % 5 === 4
          ? undefined
          : demo.world.sellers[index % 3 ? 0 : index].id,
      kind,
      code: chance.happens(0.7)
        ? `${name
            .replace(/[^A-Za-z]/g, '')
            .slice(0, 6)
            .toUpperCase()}${10 + index}`
        : undefined,
      percentage: kind === 'percentage' ? chance.between(1, 6) * 5 : undefined,
      amount:
        kind === 'amount' || kind === 'reward'
          ? demo.money(chance.between(1, 6) * 5)
          : undefined,
      minimum: chance.happens(0.5)
        ? demo.money(chance.between(2, 10) * 10)
        : undefined,
      terms: 'Once per person. Can’t be combined.',
      used:
        status === 'planned' || status === 'draft' ? 0 : chance.between(0, 390),
      limit: chance.happens(0.5) ? chance.between(4, 10) * 100 : undefined,
      startsAt: demo.at(
        status === 'planned' || status === 'draft'
          ? chance.between(1, 9)
          : -chance.between(20, 60),
      ),
      endsAt: demo.at(
        status === 'ended' ? -chance.between(1, 15) : chance.between(11, 60),
      ),
    };
  });
}
