import type { SyncRun } from '@marketplace/entities/sync-run/model';

/**
 * Believable sync runs, the same every time. Say only what the test is about:
 * `syncRunMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const syncRunMother = {
  build: (changes: Partial<SyncRun> = {}): SyncRun => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<SyncRun> = {}): readonly SyncRun[] =>
    Array.from({ length: count }, (_, n) => ({ ...create(n), ...changes })),
};

/** The day `fixedClock()` starts on. */
const START = Date.parse('2026-03-09T12:00:00Z');

const daysFromStart = (days: number) =>
  new Date(START + days * 86_400_000).toISOString();

const pick = <T>(all: readonly T[], n: number): T => all[n % all.length];

/** Spread over the whole range, and the same every time. */
const between = (low: number, high: number, n: number, digits = 0) =>
  Number((low + (high - low) * ((0.37 + n * 0.618) % 1)).toFixed(digits));

function create(n: number): SyncRun {
  return {
    id: `demo:${n + 1}`,
    status: pick(['succeeded', 'running', 'failed'] as const, n),
    connectionName: pick(['Old shop', 'Warehouse system', 'Accounting'], n),
    job: pick(['Listings', 'Stock levels', 'Invoices'], n),
    direction: pick(['in', 'out'] as const, n),
    startedAt: daysFromStart(between(-10, 0, n)),
    finishedAt: n % 4 === 3 ? undefined : daysFromStart(between(-9, 0, n)),
    read: between(100, 900, n),
    changed: between(0, 90, n),
    failed: between(0, 9, n),
    problem:
      n % 4 === 3
        ? undefined
        : pick(
            ['The other side did not answer.', 'Some prices are missing.'],
            n,
          ),
  };
}
