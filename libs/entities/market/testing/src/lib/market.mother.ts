import type { Picture } from '@marketplace/core/media/util';
import type { Market } from '@marketplace/entities/market/model';

/**
 * Believable markets, the same every time. Say only what the test is about:
 * `marketMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const marketMother = {
  build: (changes: Partial<Market> = {}): Market => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Market> = {}): readonly Market[] =>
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

function create(n: number): Market {
  return {
    id: `demo:${n + 1}`,
    status: pick(['live', 'draft', 'maintenance', 'closed'] as const, n),
    name: numbered(['Alder Homes', 'Second Orbit', 'Harbour Goods'], n),
    clientId: `demo:${(n % 7) + 1}`,
    clientName: pick(['Alder Group', 'Fennel & Finch', 'Lumen Trade'], n),
    address: pick(['alder-homes.invalid', 'orbit.invalid'], n),
    logo: n % 4 === 3 ? undefined : drawing(n),
    claim:
      n % 4 === 3
        ? undefined
        : pick(
            [
              'Good things from people nearby.',
              'Everything has a second life.',
            ],
            n,
          ),
    country: pick(['AT', 'DE', 'ES', 'CH', 'IT'], n),
    language: pick(['en', 'de', 'es'], n),
    currency: pick(['EUR', 'CHF'], n),
    blueprint: pick(['Goods', 'Homes', 'Rentals'], n),
    modules: someOf(
      [
        'purchase/bag',
        'purchase/offers',
        'listing/reviews',
        'search/map-search',
      ],
      n,
    ),
    listings: between(40, 90000, n),
    version: between(1, 60, n),
    publishedAt: n % 4 === 3 ? undefined : daysFromStart(between(-90, 0, n)),
  };
}
