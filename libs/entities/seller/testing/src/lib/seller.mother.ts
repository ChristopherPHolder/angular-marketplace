import type { Picture } from '@marketplace/core/media/util';
import type { Seller } from '@marketplace/entities/seller/model';

/**
 * Believable sellers, the same every time. Say only what the test is about:
 * `sellerMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const sellerMother = {
  build: (changes: Partial<Seller> = {}): Seller => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Seller> = {}): readonly Seller[] =>
    Array.from({ length: count }, (_, n) => ({ ...create(n), ...changes })),
};

/** The day `fixedClock()` starts on. */
const START = Date.parse('2026-03-09T12:00:00Z');

const daysFromStart = (days: number) =>
  new Date(START + days * 86_400_000).toISOString();

const pick = <T>(all: readonly T[], n: number): T => all[n % all.length];

/** Every one gets a name of its own: a second "Comet" is "Comet 2". */
const numbered = (all: readonly string[], n: number) =>
  n < all.length ? all[n] : `${pick(all, n)} ${Math.floor(n / all.length) + 1}`;

const someOf = (all: readonly string[], n: number) =>
  all.filter((_, index) => (index + n) % 2 === 0);

/** Spread over the whole range, and the same every time. */
const between = (low: number, high: number, n: number, digits = 0) =>
  Number((low + (high - low) * ((0.37 + n * 0.618) % 1)).toFixed(digits));

/** Two shapes, so nothing has to be loaded. */
const drawing = (n: number): Picture => ({
  src: `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 6"><path fill="hsl(${(n * 47) % 360} 40% 75%)" d="M0 0h8v6H0z"/><circle cx="4" cy="3" r="${1 + (n % 3) / 2}" fill="hsl(${(n * 47 + 180) % 360} 40% 40%)"/></svg>`,
  )}`,
  alt: `Drawing ${n + 1}`,
  width: 800,
  height: 600,
});

function create(n: number): Seller {
  return {
    id: `demo:${n + 1}`,
    status: pick(
      ['active', 'pending', 'away', 'blocked', 'closed'] as const,
      n,
    ),
    name: numbered(['Fennel & Finch', 'Harbour Supply', 'Studio Orrin'], n),
    userId: `demo:${(n % 7) + 1}`,
    userName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    kind: pick(['private', 'professional'] as const, n),
    logo: n % 4 === 3 ? undefined : drawing(n),
    cover: n % 4 === 3 ? undefined : drawing(n),
    about:
      n % 4 === 3
        ? undefined
        : pick(
            [
              'A family business since 1987. Everything is checked before it leaves.',
              'Small, careful and quick to answer.',
            ],
            n,
          ),
    specialties: someOf(
      [
        'Fast answers',
        'Careful packing',
        'Rare pieces',
        'Repairs',
        'Home delivery',
      ],
      n,
    ),
    featuredIds:
      n % 4 === 3
        ? undefined
        : Array.from({ length: 3 }, (_, index) => `demo:${n + index + 1}`),
    legalName:
      n % 4 === 3
        ? undefined
        : pick(['Harbour Supply Ltd', 'Orrin Trading'], n),
    registrationNumber:
      n % 4 === 3 ? undefined : pick(['HR 20418', 'FN 77120'], n),
    contactEmail:
      n % 4 === 3
        ? undefined
        : pick(['hello@harbour.invalid', 'shop@orrin.invalid'], n),
    contactPhone:
      n % 4 === 3 ? undefined : pick(['+43 1 5550143', '+49 30 5550172'], n),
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
    rating: between(3.4, 5, n, 1),
    reviews: between(0, 800, n),
    sales: between(0, 4000, n),
    answersWithin: between(1, 48, n),
    verified: n % 3 === 0,
    joinedAt: daysFromStart(between(-2500, 0, n)),
  };
}
