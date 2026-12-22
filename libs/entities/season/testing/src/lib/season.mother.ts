import type { Season } from '@marketplace/entities/season/model';

/**
 * Believable season tickets, the same every time. Say only what the test is about:
 * `seasonMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const seasonMother = {
  build: (changes: Partial<Season> = {}): Season => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Season> = {}): readonly Season[] =>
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

/** Spread over the whole range, and the same every time. */
const between = (low: number, high: number, n: number, digits = 0) =>
  Number((low + (high - low) * ((0.37 + n * 0.618) % 1)).toFixed(digits));

function create(n: number): Season {
  return {
    id: `demo:${n + 1}`,
    status: pick(['on-sale', 'draft', 'ended'] as const, n),
    name: numbered(['Friday concerts', 'Half a season', 'Four plays'], n),
    venueId: `demo:${(n % 7) + 1}`,
    venueName: pick(
      ['Tidewater Hall', 'Old Mint Theatre', 'Westbrook Dome'],
      n,
    ),
    description:
      n % 4 === 3
        ? undefined
        : pick(
            ['The same seat every time.', 'Pass it on when you can’t come.'],
            n,
          ),
    eventIds: Array.from({ length: 3 }, (_, index) => `demo:${n + index + 1}`),
    discount: between(10, 30, n),
    atMost: n % 4 === 3 ? undefined : between(40, 200, n),
    sold: between(4, 39, n),
    startsAt: daysFromStart(between(-60, -20, n)),
    endsAt: daysFromStart(between(5, 40, n)),
    keepSeatUntil: n % 4 === 3 ? undefined : daysFromStart(between(1, 4, n)),
  };
}
