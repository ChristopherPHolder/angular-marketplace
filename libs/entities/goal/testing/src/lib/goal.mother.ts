import type { Goal } from '@marketplace/entities/goal/model';

/**
 * Believable goals, the same every time. Say only what the test is about:
 * `goalMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const goalMother = {
  build: (changes: Partial<Goal> = {}): Goal => ({ ...create(0), ...changes }),
  list: (count: number, changes: Partial<Goal> = {}): readonly Goal[] =>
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

function create(n: number): Goal {
  return {
    id: `demo:${n + 1}`,
    status: pick(['on-track', 'at-risk', 'reached', 'dropped'] as const, n),
    title: numbered(
      ['Answer within a day', 'Fewer returns', 'More sellers in Eastmere'],
      n,
    ),
    ownerId: `demo:${(n % 7) + 1}`,
    ownerName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    measure: pick(['Answers', 'Returns', 'Sellers'], n),
    target: between(10, 1000, n),
    current: between(0, 1000, n),
    dueAt: daysFromStart(between(-30, 200, n)),
  };
}
