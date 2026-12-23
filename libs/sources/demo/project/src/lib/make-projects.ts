import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Project } from '@marketplace/entities/project/model';

/** Without what is worked out each time: names that follow from the rest. */
export type ProjectRecord = Omit<Project, 'ownerName'>;

/** Projects on the first day, the same ones every time the server starts. */
export function makeProjects(
  demo: DemoStart,
  chance: Chance,
): readonly ProjectRecord[] {
  return count(60, (number) => {
    const status = chance.weighted({
      planned: 2,
      running: 5,
      paused: 1,
      done: 3,
      cancelled: 1,
    });
    const budget = chance.between(20, 900) * 100;
    const progress =
      status === 'done'
        ? 100
        : status === 'planned'
          ? 0
          : chance.between(5, 95);
    return {
      id: `demo:${number}`,
      name: `${chance.pick(['New store', 'Winter campaign', 'Warehouse move', 'New tills'])} ${number}`,
      status,
      summary: chance.happens(0.5) ? 'Without a day of standstill.' : undefined,
      ownerId: chance.pick(demo.world.company.employees).id,
      budget: demo.money(budget),
      spent: demo.money(Math.round((budget * progress) / 100)),
      progress,
      startsAt: demo.at(status === 'planned' ? 10 : -chance.between(30, 200)),
      dueAt: demo.at(status === 'done' ? -5 : chance.between(20, 200)),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
