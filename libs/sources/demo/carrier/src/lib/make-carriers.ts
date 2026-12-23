import type { DemoStart } from '@marketplace/sources/demo/connection';
import {
  type Chance,
  WORLD_CARRIERS,
} from '@marketplace/sources/made-up/world';
import type { Carrier } from '@marketplace/entities/carrier/model';

/** Without what is worked out each time: names that follow from the rest. */
export type CarrierRecord = Omit<Carrier, 'addressName'>;

/** Carriers on the first day, the same ones every time the server starts. */
export function makeCarriers(
  demo: DemoStart,
  chance: Chance,
): readonly CarrierRecord[] {
  return WORLD_CARRIERS.map(({ id, name }, index) => ({
    id,
    name,
    code: name
      .split(' ')
      .map((word) => word.slice(0, 2).toUpperCase())
      .join(''),
    status:
      index < 4
        ? ('active' as const)
        : chance.pick(['setup', 'paused', 'ended'] as const),
    addressId: demo.world.addresses[index].id,
    services: ['Standard', 'Express', 'Bulky goods'].slice(0, 1 + (index % 3)),
    countries: ['AT', 'DE', 'CH'].slice(0, 1 + (index % 3)),
    maxWeight: chance.between(20, 800),
    onTime: chance.between(82, 99),
    tracking: chance.happens(0.8),
  }));
}
