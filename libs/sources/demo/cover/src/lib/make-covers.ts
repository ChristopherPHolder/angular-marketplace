import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Cover } from '@marketplace/entities/cover/model';

/** Without what is worked out each time: names that follow from the rest. */
export type CoverRecord = Omit<Cover, 'userName' | 'listingName'>;

/** Covers on the first day, the same ones every time the server starts. */
export function makeCovers(
  demo: DemoStart,
  chance: Chance,
): readonly CoverRecord[] {
  return count(90, (number) => {
    const status = chance.weighted({
      quoted: 1,
      active: 7,
      expired: 2,
      cancelled: 1,
    });
    const insured = chance.between(5, 50) * 100;
    return {
      id: `demo:${number}`,
      status,
      product: chance.pick(['Parcel cover', 'Breakage cover', 'Theft cover']),
      userId: demo.world.people[chance.between(0, 79)].id,
      listingId: chance.happens(0.6)
        ? chance.pick(demo.world.listings).id
        : undefined,
      premium: demo.money(chance.between(2, 60)),
      insured: demo.money(insured),
      excess: demo.money(chance.between(0, 10) * 10),
      startsAt: demo.at(status === 'expired' ? -400 : -chance.between(1, 300)),
      endsAt: demo.at(
        status === 'expired' ? -chance.between(1, 30) : chance.between(10, 300),
      ),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
