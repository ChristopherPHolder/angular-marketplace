import type { Money } from '@marketplace/toolkit/money';
import type { Plan } from '@marketplace/entities/plan/model';

/**
 * Believable plans, the same every time. Say only what the test is about:
 * `planMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const planMother = {
  build: (changes: Partial<Plan> = {}): Plan => ({ ...create(0), ...changes }),
  list: (count: number, changes: Partial<Plan> = {}): readonly Plan[] =>
    Array.from({ length: count }, (_, n) => ({ ...create(n), ...changes })),
};

const pick = <T>(all: readonly T[], n: number): T => all[n % all.length];

/** Every one gets a name of its own: a second "Comet" is "Comet 2". */
const numbered = (all: readonly string[], n: number) =>
  n < all.length ? all[n] : `${pick(all, n)} ${Math.floor(n / all.length) + 1}`;

const someOf = (all: readonly string[], n: number) =>
  all.filter((_, index) => (index + n) % 2 === 0);

/** Spread over the whole range, and the same every time. */
const between = (low: number, high: number, n: number, digits = 0) =>
  Number((low + (high - low) * ((0.37 + n * 0.618) % 1)).toFixed(digits));

const euros = (amount: number): Money => ({ amount, currency: 'EUR' });

function create(n: number): Plan {
  return {
    id: `demo:${n + 1}`,
    status: pick(['offered', 'draft', 'retired'] as const, n),
    name: numbered(['Starter box', 'Family box', 'Repair care'], n),
    summary:
      n % 4 === 3
        ? undefined
        : pick(['Cancel whenever you like.', 'For people who order often.'], n),
    price: euros(between(4, 90, n)),
    period: pick(['month', 'quarter', 'year'] as const, n),
    features: someOf(['Free delivery', 'Priority help', 'Member prices'], n),
    trialDays: between(0, 30, n),
    subscribers: between(0, 900, n),
  };
}
