import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Till } from '@marketplace/entities/till/model';

/** Without what is worked out each time: names that follow from the rest. */
export type TillRecord = Omit<Till, 'storeName' | 'userName'>;

/** Tills on the first day, the same ones every time the server starts. */
export function makeTills(
  demo: DemoStart,
  chance: Chance,
): readonly TillRecord[] {
  const { employees, stores } = demo.world.company;
  return count(64, (number) => {
    const isOpen = number % 3 === 0;
    const expected = chance.between(300, 1_800);
    return {
      id: `demo:${number}`,
      name: `Counter ${number}`,
      status: isOpen ? 'open' : 'closed',
      storeId: stores[number % stores.length].id,
      userId: isOpen ? employees[number % employees.length].id : undefined,
      float: demo.money(150),
      expected: demo.money(expected),
      counted: isOpen
        ? undefined
        : demo.money(expected - (number % 11 === 0 ? 2.5 : 0)),
      sales: chance.between(0, 80),
      openedAt: demo.at(-chance.next()),
      note: chance.happens(0.15) ? 'Short of small coins.' : undefined,
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
