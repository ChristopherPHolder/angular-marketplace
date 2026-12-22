import type { Money } from '@marketplace/toolkit/money';
import type { Invoice } from '@marketplace/entities/invoice/model';

/**
 * Believable invoices, the same every time. Say only what the test is about:
 * `invoiceMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const invoiceMother = {
  build: (changes: Partial<Invoice> = {}): Invoice => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Invoice> = {}): readonly Invoice[] =>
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

function create(n: number): Invoice {
  return {
    id: `demo:${n + 1}`,
    status: pick(['paid', 'draft', 'open', 'overdue', 'cancelled'] as const, n),
    number: numbered(['INV-3001', 'INV-3044'], n),
    orderId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    orderName:
      n % 4 === 3 ? undefined : pick(['A-10234', 'A-10587', 'A-11002'], n),
    issuer: pick(['Fennel & Finch', 'Harbour Supply'], n),
    recipient: pick(['Ada Field', 'Alder Group'], n),
    kind: pick(['purchase', 'fees', 'subscription', 'credit-note'] as const, n),
    lines: Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
      text: pick(['Item as ordered', 'Delivery', 'Monthly plan'], n),
      quantity: between(1, 3, n),
      price: euros(between(10, 300, n)),
    })),
    net: euros(between(20, 800, n)),
    tax: euros(between(4, 160, n)),
    total: euros(between(24, 960, n)),
    taxRate: between(5, 25, n),
    issuedAt: daysFromStart(between(-200, 0, n)),
    dueAt: daysFromStart(between(-10, 30, n)),
    paidAt: n % 4 === 3 ? undefined : daysFromStart(between(-100, 0, n)),
  };
}
