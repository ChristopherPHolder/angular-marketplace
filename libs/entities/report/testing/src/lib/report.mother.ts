import type { Report } from '@marketplace/entities/report/model';

/**
 * Believable reports, the same every time. Say only what the test is about:
 * `reportMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const reportMother = {
  build: (changes: Partial<Report> = {}): Report => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Report> = {}): readonly Report[] =>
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

function create(n: number): Report {
  return {
    id: `demo:${n + 1}`,
    status: pick(['published', 'draft', 'archived'] as const, n),
    title: numbered(
      ['Sales by week', 'Removed listings', 'Packaging we used'],
      n,
    ),
    topic: pick(['sales', 'trust', 'environment', 'finance'] as const, n),
    schedule: pick(['once', 'weekly', 'monthly'] as const, n),
    ownerId: `demo:${(n % 7) + 1}`,
    ownerName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    summary:
      n % 4 === 3
        ? undefined
        : pick(['What was sold and where.', 'What was taken down and why.'], n),
    rows: between(0, 5000, n),
    lastRunAt: n % 4 === 3 ? undefined : daysFromStart(between(-30, 0, n)),
  };
}
