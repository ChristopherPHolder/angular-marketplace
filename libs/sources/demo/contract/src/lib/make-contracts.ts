import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Contract } from '@marketplace/entities/contract/model';

/** Without what is worked out each time: names that follow from the rest. */
export type ContractRecord = Omit<Contract, 'companyName' | 'ownerName'>;

/** Contracts on the first day, the same ones every time the server starts. */
export function makeContracts(
  demo: DemoStart,
  chance: Chance,
): readonly ContractRecord[] {
  return count(80, (number) => {
    const status = chance.weighted({
      draft: 1,
      review: 1,
      signed: 6,
      ended: 2,
    });
    return {
      id: `demo:${number}`,
      title: chance.pick([
        'Delivery agreement',
        'Framework for supplies',
        'Cleaning of the stores',
        'Lease of rooms',
      ]),
      number: `C-${2000 + number}`,
      status,
      kind: chance.pick(['supply', 'service', 'sales', 'lease'] as const),
      companyId: chance.pick(demo.world.company.companies).id,
      ownerId: chance.pick(demo.world.company.employees).id,
      value: demo.money(chance.between(10, 900) * 100),
      startsAt: demo.at(-chance.between(100, 500)),
      endsAt: demo.at(
        status === 'ended' ? -chance.between(1, 60) : chance.between(5, 500),
      ),
      noticeDays: chance.pick([30, 90, 180]),
      renews: chance.happens(0.4),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
