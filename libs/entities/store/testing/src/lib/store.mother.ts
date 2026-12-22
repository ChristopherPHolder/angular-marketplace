import type { Picture } from '@marketplace/core/media/util';
import type { Store } from '@marketplace/entities/store/model';

/**
 * Believable stores, the same every time. Say only what the test is about:
 * `storeMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const storeMother = {
  build: (changes: Partial<Store> = {}): Store => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Store> = {}): readonly Store[] =>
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

function create(n: number): Store {
  return {
    id: `demo:${n + 1}`,
    status: pick(['open', 'planned', 'on-a-break', 'closed'] as const, n),
    name: numbered(['Eastmere store', 'Northfield store', 'Lindenau store'], n),
    picture: n % 4 === 3 ? undefined : drawing(n),
    managerId: `demo:${(n % 7) + 1}`,
    managerName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    street: pick(['12 Harbour Street', '4 Mill Lane'], n),
    postalCode: pick(['10200', '44010'], n),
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
    phone: pick(['+00 555 0151', '+00 555 0152'], n),
    coordinates: { latitude: 40 + n / 100, longitude: -30 - n / 100 },
    hours: Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
      weekday: between(1, 6, n),
      opens: pick(['09:00', '10:00'], n),
      closes: pick(['18:00', '19:00'], n),
    })),
    closures: Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
      from: pick(['2026-12-24', '2026-01-02'], n),
      until: n % 4 === 3 ? undefined : pick(['2026-12-26', '2026-01-03'], n),
      reason: pick(['Holidays', 'Stocktaking'], n),
    })),
    timeZone: pick(['Europe/Vienna', 'Europe/Madrid'], n),
    services: someOf(
      ['Pick up orders', 'Return things', 'Repairs', 'Trade in'],
      n,
    ),
    area: between(60, 900, n),
    note:
      n % 4 === 3
        ? undefined
        : pick(
            ['The entrance is in the yard.', 'Parking behind the house.'],
            n,
          ),
    openedAt: n % 4 === 3 ? undefined : daysFromStart(between(-3000, 0, n)),
  };
}
