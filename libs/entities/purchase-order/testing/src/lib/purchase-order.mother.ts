import type { Money } from '@marketplace/toolkit/money';
import type { PurchaseOrder } from '@marketplace/entities/purchase-order/model';

/**
 * Believable purchase orders, the same every time. Say only what the test is about:
 * `purchaseOrderMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const purchaseOrderMother = {
  build: (changes: Partial<PurchaseOrder> = {}): PurchaseOrder => ({
    ...create(0),
    ...changes,
  }),
  list: (
    count: number,
    changes: Partial<PurchaseOrder> = {},
  ): readonly PurchaseOrder[] =>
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

function create(n: number): PurchaseOrder {
  return {
    id: `demo:${n + 1}`,
    status: pick(
      [
        'received',
        'draft',
        'waiting',
        'approved',
        'ordered',
        'partly-received',
        'cancelled',
      ] as const,
      n,
    ),
    number: numbered(['B-6001', 'B-6002'], n),
    supplierId: `demo:${(n % 7) + 1}`,
    supplierName: pick(
      ['Alderway Wholesale', 'Brightwater Parts', 'Cinderford Textiles'],
      n,
    ),
    orderedById: `demo:${(n % 7) + 1}`,
    orderedByName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    approvedById: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    approvedByName:
      n % 4 === 3
        ? undefined
        : pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    lines: Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
      itemId: `demo:${(n % 7) + 1}`,
      itemName: pick(
        ['Comet 3', 'Orrin workbench', 'Fennel field kit', 'Harbour lamp'],
        n,
      ),
      quantity: between(5, 40, n),
      received: between(0, 5, n),
      price: euros(between(4, 120, n)),
    })),
    total: euros(between(80, 4000, n)),
    storeId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    storeName:
      n % 4 === 3
        ? undefined
        : pick(['Eastmere store', 'Northfield store', 'Lindenau store'], n),
    note:
      n % 4 === 3
        ? undefined
        : pick(['Please deliver before noon.', 'Same as last time.'], n),
    answer: n % 4 === 3 ? undefined : pick(['Too many for this season.'], n),
    expectedAt: daysFromStart(between(-4, 20, n)),
    createdAt: daysFromStart(between(-60, -5, n)),
    receivedAt: n % 4 === 3 ? undefined : daysFromStart(between(-4, 0, n)),
  };
}
