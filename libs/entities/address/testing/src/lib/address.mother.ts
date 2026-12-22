import type { Address } from '@marketplace/entities/address/model';

/**
 * Believable addresses, the same every time. Say only what the test is about:
 * `addressMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const addressMother = {
  build: (changes: Partial<Address> = {}): Address => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Address> = {}): readonly Address[] =>
    Array.from({ length: count }, (_, n) => ({ ...create(n), ...changes })),
};

const pick = <T>(all: readonly T[], n: number): T => all[n % all.length];

function create(n: number): Address {
  return {
    id: `demo:${n + 1}`,

    label: pick(['Home', 'Work', 'Workshop'], n),
    userId: `demo:${(n % 7) + 1}`,
    userName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    recipient: pick(['Ada Field', 'Milo Brandt'], n),
    street: pick(
      [
        '12 Harbour Street',
        '4 Mill Lane',
        '88 Orchard Road',
        '31 Station Square',
      ],
      n,
    ),
    extra:
      n % 4 === 3
        ? undefined
        : pick(['2nd floor', 'Back entrance', 'Door 7'], n),
    postalCode: pick(['10200', '44010', '80331'], n),
    city: pick(
      [
        'Eastmere',
        'Northfield',
        'Lindenau',
        'Port Alder',
        'Westbrook',
        'Rivermouth',
        'Hollowdale',
        'Saint Orla',
      ],
      n,
    ),
    country: pick(['AT', 'DE', 'ES', 'CH', 'IT'], n),
    phone: n % 4 === 3 ? undefined : pick(['+00 555 0122'], n),
    coordinates:
      n % 4 === 3
        ? undefined
        : { latitude: 40 + n / 100, longitude: -30 - n / 100 },
    use: pick(['delivery', 'billing', 'pickup'] as const, n),
    preferred: n % 3 === 0,
    instructions:
      n % 4 === 3
        ? undefined
        : pick(['Ring twice', 'Leave it with the neighbour'], n),
  };
}
