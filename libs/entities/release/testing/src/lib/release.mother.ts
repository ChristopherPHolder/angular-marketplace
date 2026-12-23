import type { Release } from '@marketplace/entities/release/model';

/**
 * Believable releases, the same every time. Say only what the test is about:
 * `releaseMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const releaseMother = {
  build: (changes: Partial<Release> = {}): Release => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Release> = {}): readonly Release[] =>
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

function create(n: number): Release {
  return {
    id: `demo:${n + 1}`,
    status: pick(
      ['live', 'planned', 'rolling', 'rolled-back', 'cancelled'] as const,
      n,
    ),
    name: numbered(['Checkout 4.2', 'Spring rules', 'Search update'], n),
    kind: pick(['app', 'rules', 'content'] as const, n),
    ownerId: `demo:${(n % 7) + 1}`,
    ownerName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    notes:
      n % 4 === 3
        ? undefined
        : pick(['Two faults fixed.', 'New delivery rules.'], n),
    plannedAt: daysFromStart(between(-60, 30, n)),
    changes: between(1, 40, n),
    rolledOut: between(0, 100, n),
  };
}
