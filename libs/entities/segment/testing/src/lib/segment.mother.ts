import type { Segment } from '@marketplace/entities/segment/model';

/**
 * Believable segments, the same every time. Say only what the test is about:
 * `segmentMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const segmentMother = {
  build: (changes: Partial<Segment> = {}): Segment => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Segment> = {}): readonly Segment[] =>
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

function create(n: number): Segment {
  return {
    id: `demo:${n + 1}`,
    status: pick(['active', 'draft', 'paused', 'archived'] as const, n),
    name: numbered(['Regulars', 'Gone quiet', 'New in Eastmere'], n),
    description:
      n % 4 === 3
        ? undefined
        : pick(
            [
              'People who hear about new things first.',
              'A small reason to come back.',
            ],
            n,
          ),
    match: pick(['all', 'any'] as const, n),
    conditions: Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
      fact: pick(['orders', 'spent', 'daysSinceOrder'], n),
      compare: pick(['at-least', 'at-most'], n),
      value: pick(['3', '500', '90'], n),
    })),
    size: between(0, 80, n),
    sizeBefore: n % 4 === 3 ? undefined : between(0, 80, n),
    ownerId: `demo:${(n % 7) + 1}`,
    ownerName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    updatedAt: daysFromStart(between(-90, 0, n)),
  };
}
