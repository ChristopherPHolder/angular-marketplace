import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance, WORLD_PLANS } from '@marketplace/sources/made-up/world';
import type { Plan } from '@marketplace/entities/plan/model';

/** Plans on the first day, the same ones every time the server starts. */
export function makePlans(demo: DemoStart, chance: Chance): readonly Plan[] {
  return WORLD_PLANS.map(({ id, name }, index) => ({
    id,
    name,
    status:
      index < 6
        ? ('offered' as const)
        : chance.pick(['draft', 'retired'] as const),
    summary: chance.happens(0.6) ? 'Cancel whenever you like.' : undefined,
    price: demo.money(chance.between(4, 60)),
    period: chance.weighted({ month: 6, quarter: 1, year: 2 }),
    features: ['Free delivery', 'Member prices', 'Priority help'].slice(
      0,
      1 + (index % 3),
    ),
    trialDays: index % 2 ? 14 : 0,
    subscribers: chance.between(0, 800),
  }));
}
