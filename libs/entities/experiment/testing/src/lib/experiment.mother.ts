import type { Experiment } from '@marketplace/entities/experiment/model';

/**
 * Believable experiments, the same every time. Say only what the test is about:
 * `experimentMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const experimentMother = {
  build: (changes: Partial<Experiment> = {}): Experiment => ({
    ...create(0),
    ...changes,
  }),
  list: (
    count: number,
    changes: Partial<Experiment> = {},
  ): readonly Experiment[] =>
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

function create(n: number): Experiment {
  return {
    id: `demo:${n + 1}`,
    status: pick(['finished', 'draft', 'running', 'paused'] as const, n),
    name: numbered(
      ['Bigger pictures', 'Shorter checkout', 'Price with tax first'],
      n,
    ),
    hypothesis: pick(
      [
        'More people open a listing.',
        'Fewer give up half way.',
        'Fewer questions about tax.',
      ],
      n,
    ),
    ownerId: `demo:${(n % 7) + 1}`,
    ownerName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    measure: pick(
      ['Orders per visit', 'Finished checkouts', 'Questions per order'],
      n,
    ),
    share: between(5, 100, n),
    lift: n % 4 === 3 ? undefined : between(-10, 20, n),
    startedAt: n % 4 === 3 ? undefined : daysFromStart(between(-60, 0, n)),
  };
}
