import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { DeliveryArea } from '@marketplace/entities/delivery-area/model';

const NAMES = [
  'Old town',
  'Harbour district',
  'Northern villages',
  'Station quarter',
  'Mill valley',
  'West bank',
  'Orchard hills',
  'Lakeside',
  'East fields',
  'South gate',
];

/** Delivery areas on the first day, the same ones every time the server starts. */
export function makeDeliveryAreas(
  demo: DemoStart,
  chance: Chance,
): readonly DeliveryArea[] {
  return NAMES.map((name, index) => ({
    id: `demo:${index + 1}`,
    name,
    status: index % 7 === 6 ? 'paused' : 'active',
    postalCodes: [String(10_000 + index * 110), String(10_010 + index * 110)],
    fee: demo.money(chance.between(3, 18)),
    freeFrom: chance.happens(0.6)
      ? demo.money(chance.between(5, 20) * 10)
      : undefined,
    leadDays: chance.between(1, 5),
    weekdays: chance.pick([
      ['Monday', 'Thursday'],
      ['Tuesday', 'Friday'],
      ['Monday', 'Wednesday', 'Friday'],
    ]),
    sameDay: index < 3,
  }));
}
