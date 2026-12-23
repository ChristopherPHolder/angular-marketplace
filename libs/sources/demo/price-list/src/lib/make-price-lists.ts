import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { PriceList } from '@marketplace/entities/price-list/model';

/** Without what is worked out each time: names that follow from the rest. */
export type PriceListRecord = Omit<PriceList, 'companyName'>;

/** Price lists on the first day, the same ones every time the server starts. */
export function makePriceLists(
  demo: DemoStart,
  chance: Chance,
): readonly PriceListRecord[] {
  return count(60, (number) => {
    const status = chance.weighted({ draft: 1, active: 6, expired: 2 });
    return {
      id: `demo:${number}`,
      name: `${chance.pick(['Wholesale', 'Schools and clubs', 'Dealers'])} ${number}`,
      status,
      companyId: chance.happens(0.8)
        ? chance.pick(demo.world.company.companies).id
        : undefined,
      discount: chance.between(0, 30),
      validFrom: demo.at(-chance.between(10, 300)),
      validUntil:
        status === 'expired' ? demo.at(-chance.between(1, 9)) : undefined,
      entries: count(chance.between(2, 6), (entry) => ({
        product: chance.pick([
          'Desk lamp',
          'City bicycle',
          'Office chair',
          'Kettle',
        ]),
        price: demo.money(chance.between(5, 400)),
        from: entry * 5,
      })),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
