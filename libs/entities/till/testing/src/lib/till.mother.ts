import type { Money } from '@marketplace/toolkit/money';
import type { Till } from '@marketplace/entities/till/model';

/**
 * Believable tills, the same every time. Say only what the test is about:
 * `tillMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const tillMother = {
  build: (changes: Partial<Till> = {}): Till => ({ ...create(0), ...changes }),
  list: (count: number, changes: Partial<Till> = {}): readonly Till[] =>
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

function create(n: number): Till {
  return {
    id: `demo:${n + 1}`,
    status: pick(['open', 'closed'] as const, n),
    name: numbered(['Front counter', 'Second counter', 'Market stall'], n),
    storeId: `demo:${(n % 7) + 1}`,
    storeName: pick(
      ['Eastmere store', 'Northfield store', 'Lindenau store'],
      n,
    ),
    userId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    userName:
      n % 4 === 3
        ? undefined
        : pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    float: euros(between(50, 300, n)),
    expected: euros(between(300, 2000, n)),
    counted: n % 4 === 3 ? undefined : euros(between(300, 2000, n)),
    sales: between(0, 90, n),
    openedAt: n % 4 === 3 ? undefined : daysFromStart(between(-2, 0, n)),
    note:
      n % 4 === 3
        ? undefined
        : pick(['Short of small coins.', 'A voucher is in the drawer.'], n),
  };
}
