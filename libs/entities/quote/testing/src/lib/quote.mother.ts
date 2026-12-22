import type { Money } from '@marketplace/toolkit/money';
import type { Quote } from '@marketplace/entities/quote/model';

/**
 * Believable quotes, the same every time. Say only what the test is about:
 * `quoteMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const quoteMother = {
  build: (changes: Partial<Quote> = {}): Quote => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Quote> = {}): readonly Quote[] =>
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

const someOf = (all: readonly string[], n: number) =>
  all.filter((_, index) => (index + n) % 2 === 0);

/** Spread over the whole range, and the same every time. */
const between = (low: number, high: number, n: number, digits = 0) =>
  Number((low + (high - low) * ((0.37 + n * 0.618) % 1)).toFixed(digits));

const euros = (amount: number): Money => ({ amount, currency: 'EUR' });

function create(n: number): Quote {
  return {
    id: `demo:${n + 1}`,
    status: pick(
      ['accepted', 'requested', 'offered', 'declined', 'expired'] as const,
      n,
    ),
    title: numbered(
      [
        'Loan over 36 months',
        'Full cover',
        'Door to door',
        'Inspection on site',
      ],
      n,
    ),
    provider: pick(['Fairlane Finance', 'Calm Cover', 'Heavy Haul'], n),
    kind: pick(
      [
        'loan',
        'insurance',
        'transport',
        'inspection',
        'valuation',
        'paperwork',
      ] as const,
      n,
    ),
    customerId: `demo:${(n % 7) + 1}`,
    customerName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    listingId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    listingName:
      n % 4 === 3
        ? undefined
        : pick(
            ['Comet 3', 'Harbour loft', 'Orrin workbench', 'Fennel field kit'],
            n,
          ),
    total: euros(between(40, 6000, n)),
    monthly: n % 4 === 3 ? undefined : euros(between(9, 300, n)),
    interest: n % 4 === 3 ? undefined : between(1, 9, n),
    months: n % 4 === 3 ? undefined : between(6, 72, n),
    includes: someOf(
      ['Pickup', 'Insurance', 'A written report', 'Cancel any time'],
      n,
    ),
    conditions:
      n % 4 === 3
        ? undefined
        : pick(['Subject to a short check.', 'Valid within the country.'], n),
    createdAt: daysFromStart(between(-20, 0, n)),
    validUntil: daysFromStart(between(1, 30, n)),
  };
}
