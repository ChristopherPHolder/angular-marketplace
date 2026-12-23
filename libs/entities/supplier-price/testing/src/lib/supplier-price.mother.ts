import type { Money } from '@marketplace/toolkit/money';
import type { SupplierPrice } from '@marketplace/entities/supplier-price/model';

/**
 * Believable supplier prices, the same every time. Say only what the test is about:
 * `supplierPriceMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const supplierPriceMother = {
  build: (changes: Partial<SupplierPrice> = {}): SupplierPrice => ({
    ...create(0),
    ...changes,
  }),
  list: (
    count: number,
    changes: Partial<SupplierPrice> = {},
  ): readonly SupplierPrice[] =>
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

function create(n: number): SupplierPrice {
  return {
    id: `demo:${n + 1}`,
    status: pick(['agreed', 'asked', 'offered', 'ended'] as const, n),
    supplierId: `demo:${(n % 7) + 1}`,
    supplierName: pick(
      ['Alderway Wholesale', 'Brightwater Parts', 'Cinderford Textiles'],
      n,
    ),
    itemId: `demo:${(n % 7) + 1}`,
    itemName: pick(
      ['Comet 3', 'Orrin workbench', 'Fennel field kit', 'Harbour lamp'],
      n,
    ),
    supplierCode: n % 4 === 3 ? undefined : pick(['AW-118', 'BP-204'], n),
    price: euros(between(4, 400, n)),
    minimumQuantity: between(1, 50, n),
    deliveryDays: between(2, 30, n),
    preferred: n % 3 === 0,
    validUntil: n % 4 === 3 ? undefined : daysFromStart(between(1, 300, n)),
    note:
      n % 4 === 3
        ? undefined
        : pick(['Cheaper by the pallet.', 'Price fixed until spring.'], n),
    updatedAt: daysFromStart(between(-90, 0, n)),
  };
}
