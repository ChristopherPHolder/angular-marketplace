import type { Carrier } from '@marketplace/entities/carrier/model';

/**
 * Believable carriers, the same every time. Say only what the test is about:
 * `carrierMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const carrierMother = {
  build: (changes: Partial<Carrier> = {}): Carrier => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Carrier> = {}): readonly Carrier[] =>
    Array.from({ length: count }, (_, n) => ({ ...create(n), ...changes })),
};

const pick = <T>(all: readonly T[], n: number): T => all[n % all.length];

/** Every one gets a name of its own: a second "Comet" is "Comet 2". */
const numbered = (all: readonly string[], n: number) =>
  n < all.length ? all[n] : `${pick(all, n)} ${Math.floor(n / all.length) + 1}`;

const someOf = (all: readonly string[], n: number) =>
  all.filter((_, index) => (index + n) % 2 === 0);

/** Spread over the whole range, and the same every time. */
const between = (low: number, high: number, n: number, digits = 0) =>
  Number((low + (high - low) * ((0.37 + n * 0.618) % 1)).toFixed(digits));

function create(n: number): Carrier {
  return {
    id: `demo:${n + 1}`,
    status: pick(['active', 'setup', 'paused', 'ended'] as const, n),
    name: numbered(
      ['Harbour Parcel', 'Northwind Freight', 'Cycle Couriers'],
      n,
    ),
    code: pick(['HBP', 'NWF', 'CYC'], n),
    addressId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    addressName:
      n % 4 === 3
        ? undefined
        : pick(
            [
              '12 Harbour Street',
              '4 Mill Lane',
              '88 Orchard Road',
              '31 Station Square',
            ],
            n,
          ),
    services: someOf(['Standard', 'Express', 'Bulky goods'], n),
    countries: someOf(['AT', 'DE', 'CH'], n),
    maxWeight: between(10, 1000, n),
    onTime: between(80, 100, n),
    tracking: n % 3 === 0,
  };
}
