import type { DemoMarket } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Promotion } from '@marketplace/entities/promotion/model';

/** Promotions on the first day, the same ones every time the server starts. */
export function makePromotions(
  demo: DemoMarket,
  chance: Chance,
): readonly Promotion[] {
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
