import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Repair } from '@marketplace/entities/repair/model';

/** Without what is worked out each time: names that follow from the rest. */
export type RepairRecord = Omit<Repair, 'userName' | 'itemName'>;

const FAULTS = [
  'Does not switch on',
  'Loose chain',
  'Cracked screen',
  'Torn seam',
  'Sticking drawer',
];

/** Repairs on the first day, the same ones every time the server starts. */
export function makeRepairs(
  demo: DemoStart,
  chance: Chance,
): readonly RepairRecord[] {
  const { company, people } = demo.world;
  return count(90, (number) => {
    const status = chance.weighted({
      received: 3,
      diagnosed: 2,
      working: 3,
      ready: 2,
      returned: 6,
      cancelled: 1,
    });
    const warranty = chance.happens(0.2);
    const price = chance.between(15, 220);
    const found = status !== 'received' && status !== 'cancelled';
    return {
      id: `demo:${number}`,
      status,
      fault: chance.pick(FAULTS),
      userId: people[(number * 7) % 60].id,
      itemId: chance.happens(0.7)
        ? company.items[number % company.items.length].id
        : undefined,
      diagnosis: found ? 'A worn part has to be replaced.' : undefined,
      estimate: found ? demo.money(warranty ? 0 : price) : undefined,
      cost:
        status === 'ready' || status === 'returned'
          ? demo.money(warranty ? 0 : price)
          : undefined,
      warranty,
      minutesWorked: found ? chance.between(10, 180) : 0,
      receivedAt: demo.at(-chance.between(1, 50)),
      promisedAt: demo.at(chance.between(-3, 14)),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
