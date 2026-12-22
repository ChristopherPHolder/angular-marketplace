import type { Picture } from '@marketplace/core/media/util';
import type { Venue } from '@marketplace/entities/venue/model';

/**
 * Believable halls, the same every time. Say only what the test is about:
 * `venueMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const venueMother = {
  build: (changes: Partial<Venue> = {}): Venue => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Venue> = {}): readonly Venue[] =>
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

function create(n: number): Venue {
  return {
    id: `demo:${n + 1}`,
    status: pick(['open', 'draft', 'closed'] as const, n),
    name: numbered(['Tidewater Hall', 'Old Mint Theatre', 'Westbrook Dome'], n),
    kind: pick(
      [
        'theatre',
        'concert-hall',
        'arena',
        'conference-center',
        'open-air',
      ] as const,
      n,
    ),
    city: pick(['Eastmere', 'Northfield', 'Westbrook'], n),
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
    picture: n % 4 === 3 ? undefined : drawing(n),
    description:
      n % 4 === 3
        ? undefined
        : pick(
            [
              'Every seat has a view of the stage.',
              'A former mint with a glass roof.',
            ],
            n,
          ),
    plan: {
      width: 12,
      depth: 10,
      parts: [
        {
          id: 'A',
          name: 'Stalls',
          kind: 'rows',
          at: { x: 6, y: 5 },
          rows: [
            { name: '1', seats: 6 },
            { name: '2', seats: 8 },
          ],
        },
        {
          id: 'S',
          name: 'Standing',
          kind: 'standing',
          at: { x: 6, y: 9 },
          outline: [
            { x: -4, y: -1 },
            { x: 4, y: -1 },
            { x: 4, y: 1 },
            { x: -4, y: 1 },
          ],
          capacity: 40,
        },
      ],
      landmarks: [
        {
          id: 'stage',
          kind: 'stage',
          at: { x: 6, y: 2 },
          outline: [
            { x: -3, y: -1 },
            { x: 3, y: -1 },
            { x: 3, y: 1 },
            { x: -3, y: 1 },
          ],
        },
      ],
    },
    rooms: someOf(['Main hall', 'Studio', 'Foyer'], n),
    access: someOf(
      ['Step-free entrance', 'Hearing loop', 'Lift to every floor'],
      n,
    ),
    capacity: between(60, 900, n),
    updatedAt: daysFromStart(between(-200, 0, n)),
  };
}
