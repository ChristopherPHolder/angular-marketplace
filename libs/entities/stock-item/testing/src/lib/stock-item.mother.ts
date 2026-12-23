import type { Money } from '@marketplace/toolkit/money';
import type { StockItem } from '@marketplace/entities/stock-item/model';

/**
 * Believable stock, the same every time. Say only what the test is about:
 * `stockItemMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const stockItemMother = {
  build: (changes: Partial<StockItem> = {}): StockItem => ({
    ...create(0),
    ...changes,
  }),
  list: (
    count: number,
    changes: Partial<StockItem> = {},
  ): readonly StockItem[] =>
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

function create(n: number): StockItem {
  return {
    id: `demo:${n + 1}`,
    status: pick(
      ['available', 'checking', 'blocked', 'written-off'] as const,
      n,
    ),
    itemId: `demo:${(n % 7) + 1}`,
    itemName: pick(
      ['Comet 3', 'Orrin workbench', 'Fennel field kit', 'Harbour lamp'],
      n,
    ),
    itemNumber: pick(['N-1001', 'N-1002'], n),
    placeId: `demo:${(n % 7) + 1}`,
    placeName: pick(['A-01-1', 'A-01-2', 'B-02-1', 'C-03-3'], n),
    storeId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    storeName:
      n % 4 === 3
        ? undefined
        : pick(['Eastmere store', 'Northfield store', 'Lindenau store'], n),
    quantity: between(10, 60, n),
    reserved: between(0, 6, n),
    onOrder: between(0, 40, n),
    reorderAt: between(4, 12, n),
    reorderTo: between(20, 80, n),
    unitCost: euros(between(5, 200, n)),
    batch: n % 4 === 3 ? undefined : pick(['B-26-04', 'B-26-07'], n),
    bestBefore: n % 4 === 3 ? undefined : daysFromStart(between(1, 300, n)),
    countedAt: n % 4 === 3 ? undefined : daysFromStart(between(-120, 0, n)),
    updatedAt: daysFromStart(between(-30, 0, n)),
  };
}
