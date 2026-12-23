import type { Money } from '@marketplace/toolkit/money';
import type { Repair } from '@marketplace/entities/repair/model';

/**
 * Believable repairs, the same every time. Say only what the test is about:
 * `repairMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const repairMother = {
  build: (changes: Partial<Repair> = {}): Repair => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Repair> = {}): readonly Repair[] =>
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

const euros = (amount: number): Money => ({ amount, currency: 'EUR' });

function create(n: number): Repair {
  return {
    id: `demo:${n + 1}`,
    status: pick(
      [
        'ready',
        'received',
        'diagnosed',
        'working',
        'returned',
        'cancelled',
      ] as const,
      n,
    ),
    fault: numbered(['Does not switch on', 'Loose chain', 'Cracked screen'], n),
    userId: `demo:${(n % 7) + 1}`,
    userName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    itemId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    itemName:
      n % 4 === 3
        ? undefined
        : pick(
            ['Comet 3', 'Orrin workbench', 'Fennel field kit', 'Harbour lamp'],
            n,
          ),
    diagnosis:
      n % 4 === 3
        ? undefined
        : pick(['The cable is broken.', 'A part has to be ordered.'], n),
    estimate: n % 4 === 3 ? undefined : euros(between(10, 400, n)),
    cost: n % 4 === 3 ? undefined : euros(between(10, 400, n)),
    warranty: n % 3 === 0,
    minutesWorked: between(0, 300, n),
    receivedAt: daysFromStart(between(-60, 0, n)),
    promisedAt: daysFromStart(between(1, 21, n)),
  };
}
