import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { BusinessRule } from '@marketplace/entities/business-rule/model';

/** Without what is worked out each time: names that follow from the rest. */
export type BusinessRuleRecord = Omit<BusinessRule, 'ownerName'>;

/** Rules on the first day, the same ones every time the server starts. */
export function makeBusinessRules(
  demo: DemoStart,
  chance: Chance,
): readonly BusinessRuleRecord[] {
  const RULES = [
    [
      'Free delivery',
      'delivery',
      'The bag is worth more than 50',
      'Delivery costs nothing',
    ],
    ['New sellers', 'trust', 'A seller is new', 'Somebody looks first'],
    ['Never below cost', 'pricing', 'A price is under cost', 'Refuse it'],
    ['Double points', 'rewards', 'It is a birthday', 'Give twice the points'],
  ] as const;
  return count(80, (number) => {
    const [name, area, condition, outcome] = chance.pick(RULES);
    return {
      id: `demo:${number}`,
      name: `${name} ${number}`,
      status: chance.weighted({ draft: 1, testing: 1, live: 6, off: 1 }),
      area,
      condition,
      outcome,
      priority: chance.between(1, 100),
      ownerId: chance.pick(demo.world.company.employees).id,
      validFrom: chance.happens(0.5)
        ? demo.at(-chance.between(1, 300))
        : undefined,
      matches: chance.between(0, 4000),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
