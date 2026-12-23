import type { Shift } from '@marketplace/entities/shift/model';

/**
 * Believable shifts, the same every time. Say only what the test is about:
 * `shiftMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const shiftMother = {
  build: (changes: Partial<Shift> = {}): Shift => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Shift> = {}): readonly Shift[] =>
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

function create(n: number): Shift {
  return {
    id: `demo:${n + 1}`,
    status: pick(
      ['confirmed', 'open', 'planned', 'offered', 'done', 'cancelled'] as const,
      n,
    ),
    work: numbered(['Early shift', 'Late shift', 'Doors open'], n),
    team: pick(
      ['counter', 'entrance', 'stage', 'service', 'office'] as const,
      n,
    ),
    userId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    userName:
      n % 4 === 3
        ? undefined
        : pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    storeId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    storeName:
      n % 4 === 3
        ? undefined
        : pick(['Eastmere store', 'Northfield store', 'Lindenau store'], n),
    startsAt: daysFromStart(between(1, 14, n)),
    endsAt: daysFromStart(15),
    breakMinutes: between(30, 60, n),
    note:
      n % 4 === 3
        ? undefined
        : pick(
            ['The keys are at the gate.', 'Swap with me? I have a wedding.'],
            n,
          ),
  };
}
