import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Goal } from '@marketplace/entities/goal/model';

/** Without what is worked out each time: names that follow from the rest. */
export type GoalRecord = Omit<Goal, 'ownerName'>;

/** Goals on the first day, the same ones every time the server starts. */
export function makeGoals(
  demo: DemoStart,
  chance: Chance,
): readonly GoalRecord[] {
  const GOALS = [
    ['Answer within a day', 'Answers'],
    ['Fewer returns', 'Returns'],
    ['More sellers', 'Sellers'],
    ['Repair more', 'Repairs'],
  ] as const;
  return count(64, (number) => {
    const [title, measure] = chance.pick(GOALS);
    const status = chance.weighted({
      'on-track': 5,
      'at-risk': 2,
      reached: 2,
      dropped: 1,
    });
    const target = chance.between(2, 50) * 10;
    return {
      id: `demo:${number}`,
      title: `${title} ${number}`,
      status,
      measure,
      ownerId: chance.pick(demo.world.company.employees).id,
      target,
      current: status === 'reached' ? target : chance.between(0, target - 1),
      dueAt: demo.at(chance.between(-20, 200)),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
