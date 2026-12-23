import type { DemoStart } from '@marketplace/sources/demo/connection';
import {
  type Chance,
  WORLD_CARRIERS,
} from '@marketplace/sources/made-up/world';
import type { RateCard } from '@marketplace/entities/rate-card/model';

/** Without what is worked out each time: names that follow from the rest. */
export type RateCardRecord = Omit<RateCard, 'carrierName'>;

/** Rate cards on the first day, the same ones every time the server starts. */
export function makeRateCards(
  demo: DemoStart,
  chance: Chance,
): readonly RateCardRecord[] {
  return count(66, (number) => {
    const zone = chance.pick(['local', 'national', 'abroad'] as const);
    const service = chance.pick(['Standard', 'Express', 'Bulky goods']);
    return {
      id: `demo:${number}`,
      name: `${service} ${zone} ${number}`,
      status: chance.weighted({ draft: 1, active: 6, retired: 2 }),
      carrierId: chance.pick(WORLD_CARRIERS).id,
      service,
      zone,
      base: demo.money(chance.between(3, 30)),
      perKilo: demo.money(chance.between(0, 3)),
      leadDays: chance.between(1, 6),
      validFrom: demo.at(-chance.between(1, 300)),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
