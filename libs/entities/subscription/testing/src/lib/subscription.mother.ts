import type { Money } from '@marketplace/toolkit/money';
import type { Subscription } from '@marketplace/entities/subscription/model';

/**
 * Believable subscriptions, the same every time. Say only what the test is about:
 * `subscriptionMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const subscriptionMother = {
  build: (changes: Partial<Subscription> = {}): Subscription => ({
    ...create(0),
    ...changes,
  }),
  list: (
    count: number,
    changes: Partial<Subscription> = {},
  ): readonly Subscription[] =>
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

const euros = (amount: number): Money => ({ amount, currency: 'EUR' });

function create(n: number): Subscription {
  return {
    id: `demo:${n + 1}`,
    status: pick(
      ['active', 'trial', 'paused', 'overdue', 'cancelled'] as const,
      n,
    ),
    planId: `demo:${(n % 7) + 1}`,
    planName: pick(['Starter box', 'Family box', 'Repair care'], n),
    userId: `demo:${(n % 7) + 1}`,
    userName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    price: euros(between(4, 90, n)),
    period: pick(['month', 'quarter', 'year'] as const, n),
    quantity: between(1, 4, n),
    nextAt: daysFromStart(between(1, 30, n)),
    startedAt: daysFromStart(between(-500, 0, n)),
    payments: between(0, 24, n),
  };
}
