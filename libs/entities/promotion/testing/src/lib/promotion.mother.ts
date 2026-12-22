import type { Money } from '@marketplace/toolkit/money';
import type { Promotion } from '@marketplace/entities/promotion/model';

/**
 * Believable promotions, the same every time. Say only what the test is about:
 * `promotionMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const promotionMother = {
  build: (changes: Partial<Promotion> = {}): Promotion => ({
    ...create(0),
    ...changes,
  }),
  list: (
    count: number,
    changes: Partial<Promotion> = {},
  ): readonly Promotion[] =>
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

function create(n: number): Promotion {
  return {
    id: `demo:${n + 1}`,
    status: pick(['active', 'draft', 'planned', 'paused', 'ended'] as const, n),
    name: numbered(
      [
        'Welcome present',
        'Spring clearance',
        'Free delivery week',
        'For regulars',
      ],
      n,
    ),
    sellerId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    sellerName:
      n % 4 === 3
        ? undefined
        : pick(['Fennel & Finch', 'Harbour Supply', 'Studio Orrin'], n),
    code:
      n % 4 === 3 ? undefined : pick(['WELCOME10', 'SPRING', 'FREESHIP'], n),
    kind: pick(
      ['percentage', 'amount', 'free-delivery', 'bundle', 'reward'] as const,
      n,
    ),
    percentage: n % 4 === 3 ? undefined : between(5, 50, n),
    amount: n % 4 === 3 ? undefined : euros(between(5, 40, n)),
    minimum: n % 4 === 3 ? undefined : euros(between(20, 100, n)),
    terms:
      n % 4 === 3
        ? undefined
        : pick(
            [
              'Once per person. Not together with other codes.',
              'While there are some left.',
            ],
            n,
          ),
    used: between(0, 400, n),
    limit: n % 4 === 3 ? undefined : between(400, 1000, n),
    startsAt: daysFromStart(between(-60, 10, n)),
    endsAt: daysFromStart(between(11, 60, n)),
  };
}
