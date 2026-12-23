import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Budget } from '@marketplace/entities/budget/model';

/** Without what is worked out each time: names that follow from the rest. */
export type BudgetRecord = Omit<Budget, 'companyName' | 'ownerName'>;

const TITLES = [
  'Office supplies',
  'Workshop tools',
  'Travel',
  'Furniture',
  'Cleaning',
  'Safety',
];
const TEAMS = ['Front desk', 'Workshop', 'Teaching', 'Kitchen'];

/** Budgets on the first day, the same ones every time the server starts. */
export function makeBudgets(
  demo: DemoStart,
  chance: Chance,
): readonly BudgetRecord[] {
  const { companies } = demo.world.company;
  return count(72, (number) => {
    const company = companies[(number - 1) % companies.length];
    const amount = chance.between(1, 40) * 500;
    const status = chance.weighted({
      planned: 2,
      active: 7,
      closed: 2,
      archived: 1,
    });
    return {
      id: `demo:${number}`,
      title: TITLES[number % TITLES.length],
      companyId: company.id,
      team: TEAMS[number % TEAMS.length],
      period: chance.pick(['month', 'quarter', 'year'] as const),
      status,
      amount: demo.money(amount),
      spent: demo.money(
        status === 'planned'
          ? 0
          : Math.round(amount * (0.2 + chance.next() * 0.9)),
      ),
      warnAt: chance.pick([70, 80, 90]),
      ownerId: company.memberIds[0],
      startsAt: demo.at(status === 'planned' ? 10 : -chance.between(20, 200)),
      endsAt: demo.at(
        status === 'closed' || status === 'archived'
          ? -chance.between(1, 19)
          : chance.between(30, 300),
      ),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
