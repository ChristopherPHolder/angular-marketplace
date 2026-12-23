import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Experiment } from '@marketplace/entities/experiment/model';

/** Without what is worked out each time: names that follow from the rest. */
export type ExperimentRecord = Omit<Experiment, 'ownerName'>;

/** Experiments on the first day, the same ones every time the server starts. */
export function makeExperiments(
  demo: DemoStart,
  chance: Chance,
): readonly ExperimentRecord[] {
  const IDEAS = [
    ['Bigger pictures', 'More people open a listing.', 'Listings opened'],
    ['Shorter checkout', 'Fewer give up half way.', 'Finished checkouts'],
    [
      'Price with tax first',
      'Fewer questions about tax.',
      'Questions per order',
    ],
  ] as const;
  return count(60, (number) => {
    const status = chance.weighted({
      draft: 1,
      running: 3,
      paused: 1,
      finished: 5,
    });
    const [name, hypothesis, measure] = chance.pick(IDEAS);
    return {
      id: `demo:${number}`,
      name: `${name} ${number}`,
      status,
      hypothesis,
      measure,
      ownerId: chance.pick(demo.world.company.employees).id,
      share: chance.pick([10, 25, 50]),
      lift: status === 'finished' ? chance.between(-8, 15) : undefined,
      startedAt:
        status === 'draft' ? undefined : demo.at(-chance.between(1, 60)),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
