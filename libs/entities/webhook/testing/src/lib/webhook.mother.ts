import type { Webhook } from '@marketplace/entities/webhook/model';

/**
 * Believable webhooks, the same every time. Say only what the test is about:
 * `webhookMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const webhookMother = {
  build: (changes: Partial<Webhook> = {}): Webhook => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Webhook> = {}): readonly Webhook[] =>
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

function create(n: number): Webhook {
  return {
    id: `demo:${n + 1}`,
    status: pick(['active', 'failing', 'paused'] as const, n),
    name: numbered(
      ['Tell the warehouse', 'Update our books', 'Chat message'],
      n,
    ),
    address: pick(
      ['https://hooks.warehouse.invalid/orders', 'https://books.invalid/in'],
      n,
    ),
    ownerId: `demo:${(n % 7) + 1}`,
    ownerName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    appId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    appName:
      n % 4 === 3
        ? undefined
        : pick(
            ['Parcel Pilot', 'Ledger Link', 'Review Radar', 'Stock Sense'],
            n,
          ),
    topics: someOf(['order.placed', 'stock.low', 'claim.opened'], n),
    secretHint: pick(['whs_…4f1c', 'whs_…b02e'], n),
    failuresInARow: between(0, 6, n),
    successRate: between(60, 100, n),
    lastDeliveryAt: n % 4 === 3 ? undefined : daysFromStart(between(-3, 0, n)),
    createdAt: daysFromStart(between(-300, 0, n)),
  };
}
