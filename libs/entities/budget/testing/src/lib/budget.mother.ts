import type { Money } from '@marketplace/toolkit/money';
import type { Budget } from '@marketplace/entities/budget/model';

/**
 * Believable budgets, the same every time. Say only what the test is about:
 * `budgetMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const budgetMother = {
  build: (changes: Partial<Budget> = {}): Budget => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Budget> = {}): readonly Budget[] =>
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

function create(n: number): Budget {
  return {
    id: `demo:${n + 1}`,
    status: pick(['active', 'planned', 'closed', 'archived'] as const, n),
    title: numbered(['Office supplies', 'Workshop tools', 'Travel'], n),
    companyId: `demo:${(n % 7) + 1}`,
    companyName: pick(
      ['Brookhaven Clinics', 'Calder Schools', 'Anchor & Drift Hotels'],
      n,
    ),
    team:
      n % 4 === 3 ? undefined : pick(['Front desk', 'Workshop', 'Teaching'], n),
    period: pick(['month', 'quarter', 'year'] as const, n),
    amount: euros(between(500, 20000, n)),
    spent: euros(between(0, 15000, n)),
    warnAt: between(60, 90, n),
    ownerId: `demo:${(n % 7) + 1}`,
    ownerName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    startsAt: daysFromStart(between(-90, 0, n)),
    endsAt: daysFromStart(between(30, 300, n)),
  };
}
