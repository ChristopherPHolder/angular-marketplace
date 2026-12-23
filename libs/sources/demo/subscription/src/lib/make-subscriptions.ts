import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance, WORLD_PLANS } from '@marketplace/sources/made-up/world';
import type { Subscription } from '@marketplace/entities/subscription/model';

/** Without what is worked out each time: names that follow from the rest. */
export type SubscriptionRecord = Omit<Subscription, 'planName' | 'userName'>;

/** Subscriptions on the first day, the same ones every time the server starts. */
export function makeSubscriptions(
  demo: DemoStart,
  chance: Chance,
): readonly SubscriptionRecord[] {
  return count(120, (number) => {
    const status = chance.weighted({
      trial: 1,
      active: 8,
      paused: 1,
      overdue: 1,
      cancelled: 2,
    });
    return {
      id: `demo:${number}`,
      status,
      planId: chance.pick(WORLD_PLANS).id,
      userId: demo.world.people[chance.between(0, 79)].id,
      price: demo.money(chance.between(4, 60)),
      period: chance.weighted({ month: 6, quarter: 1, year: 2 }),
      quantity: chance.weighted({ 1: 8, 2: 2 }) === '2' ? 2 : 1,
      nextAt: demo.at(chance.between(1, 30)),
      startedAt: demo.at(-chance.between(1, 500)),
      payments: status === 'trial' ? 0 : chance.between(1, 24),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
