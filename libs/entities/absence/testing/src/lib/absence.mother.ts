import type { Absence } from '@marketplace/entities/absence/model';

/**
 * Believable absences, the same every time. Say only what the test is about:
 * `absenceMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const absenceMother = {
  build: (changes: Partial<Absence> = {}): Absence => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Absence> = {}): readonly Absence[] =>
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

function create(n: number): Absence {
  return {
    id: `demo:${n + 1}`,
    status: pick(['approved', 'asked', 'declined', 'withdrawn'] as const, n),
    summary: numbered(['Summer holiday', 'Flu', 'Moving house'], n),
    userId: `demo:${(n % 7) + 1}`,
    userName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    kind: pick(
      ['holiday', 'sick', 'training', 'parental', 'unpaid'] as const,
      n,
    ),
    from: daysFromStart(between(1, 30, n)),
    until: daysFromStart(between(31, 40, n)),
    halfDay: n % 3 === 0,
    standInId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    standInName:
      n % 4 === 3
        ? undefined
        : pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    note:
      n % 4 === 3
        ? undefined
        : pick(
            ['I can be reached in an emergency.', 'The doctor’s note follows.'],
            n,
          ),
  };
}
