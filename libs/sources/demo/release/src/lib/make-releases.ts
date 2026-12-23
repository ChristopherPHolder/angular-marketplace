import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Release } from '@marketplace/entities/release/model';

/** Without what is worked out each time: names that follow from the rest. */
export type ReleaseRecord = Omit<Release, 'ownerName'>;

/** Releases on the first day, the same ones every time the server starts. */
export function makeReleases(
  demo: DemoStart,
  chance: Chance,
): readonly ReleaseRecord[] {
  return count(60, (number) => {
    const status = chance.weighted({
      planned: 2,
      rolling: 1,
      live: 7,
      'rolled-back': 1,
    });
    return {
      id: `demo:${number}`,
      name: `${chance.pick(['Checkout', 'Search', 'Delivery rules', 'Help pages'])} 4.${number}`,
      status,
      kind: chance.pick(['app', 'rules', 'content'] as const),
      ownerId: chance.pick(demo.world.company.employees).id,
      notes: chance.happens(0.5) ? 'Two faults fixed.' : undefined,
      plannedAt: demo.at(
        status === 'planned' ? chance.between(1, 30) : -chance.between(0, 60),
      ),
      changes: chance.between(1, 40),
      rolledOut:
        status === 'live'
          ? 100
          : status === 'rolling'
            ? chance.pick([10, 25, 50])
            : 0,
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
