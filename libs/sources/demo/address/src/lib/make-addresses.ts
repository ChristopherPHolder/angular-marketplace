import type { DemoMarket } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Address } from '@marketplace/entities/address/model';
import type { Coordinates } from '@marketplace/toolkit/geometry';

/** Without what is worked out each time: names that follow from the rest. */
export type AddressRecord = Omit<Address, 'userName'>;

const near = (
  { latitude, longitude }: Coordinates,
  chance: Chance,
): Coordinates => ({
  latitude: latitude + chance.between(-90, 90) / 2_000,
  longitude: longitude + chance.between(-90, 90) / 2_000,
});

/** Addresses on the first day, the same ones every time the server starts. */
export function makeAddresses(
  demo: DemoMarket,
  chance: Chance,
): readonly AddressRecord[] {
  return demo.world.addresses.map(
    ({ id, userId, label, street, city }, index) => ({
      id,
      userId,
      label,
      street,
      recipient: demo.nameOf('user', userId),
      extra: chance.happens(0.3)
        ? chance.pick(['2nd floor', 'Back entrance', 'Door 7'])
        : undefined,
      postalCode: city.postalCode,
      city: city.name,
      country: city.country,
      phone: chance.happens(0.4) ? `+447700900${200 + index}` : undefined,
      coordinates: near(city.coordinates, chance),
      use:
        label === 'Home'
          ? 'delivery'
          : chance.pick(['billing', 'pickup'] as const),
      preferred: label === 'Home',
      instructions: chance.happens(0.25)
        ? chance.pick(['Ring twice', 'Leave it with the neighbour'])
        : undefined,
    }),
  );
}
