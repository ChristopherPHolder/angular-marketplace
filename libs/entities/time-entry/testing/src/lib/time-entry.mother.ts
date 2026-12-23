import type { TimeEntry } from '@marketplace/entities/time-entry/model';

/**
 * Believable time entries, the same every time. Say only what the test is about:
 * `timeEntryMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const timeEntryMother = {
  build: (changes: Partial<TimeEntry> = {}): TimeEntry => ({
    ...create(0),
    ...changes,
  }),
  list: (
    count: number,
    changes: Partial<TimeEntry> = {},
  ): readonly TimeEntry[] =>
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

function create(n: number): TimeEntry {
  return {
    id: `demo:${n + 1}`,
    status: pick(['approved', 'running', 'recorded', 'rejected'] as const, n),
    work: numbered(['Counter', 'Packing orders', 'Stock count'], n),
    userId: `demo:${(n % 7) + 1}`,
    userName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    startedAt: daysFromStart(between(-14, 0, n)),
    endedAt: n % 4 === 3 ? undefined : daysFromStart(between(-14, 0, n)),
    breakMinutes: between(0, 45, n),
    source: pick(['clock', 'phone', 'hand'] as const, n),
    note:
      n % 4 === 3
        ? undefined
        : pick(['Forgot to clock out.', 'Stayed for a late delivery.'], n),
  };
}
