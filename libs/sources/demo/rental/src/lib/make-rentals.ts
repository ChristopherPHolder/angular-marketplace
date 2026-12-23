import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance, WORLD_ASSETS } from '@marketplace/sources/made-up/world';
import type { Rental } from '@marketplace/entities/rental/model';

/** Without what is worked out each time: names that follow from the rest. */
export type RentalRecord = Omit<Rental, 'assetName' | 'userName'>;

/** Rentals on the first day, the same ones every time the server starts. */
export function makeRentals(
  demo: DemoStart,
  chance: Chance,
): readonly RentalRecord[] {
  return count(110, (number) => {
    const status = chance.weighted({
      reserved: 3,
      out: 3,
      late: 1,
      returned: 8,
      cancelled: 1,
    });
    const from =
      status === 'reserved'
        ? chance.between(1, 20)
        : status === 'out'
          ? -chance.between(0, 4)
          : -chance.between(10, 60);
    const price = chance.between(10, 200);
    return {
      id: `demo:${number}`,
      status,
      assetId: chance.pick(WORLD_ASSETS).id,
      userId: demo.world.people[chance.between(0, 79)].id,
      from: demo.at(from),
      until: demo.at(status === 'late' ? from + 3 : from + 7),
      price: demo.money(price),
      deposit: demo.money(100),
      returnedAt: status === 'returned' ? demo.at(from + 6) : undefined,
      damage:
        status === 'returned' && chance.happens(0.1)
          ? 'A scratch on the lid.'
          : undefined,
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
