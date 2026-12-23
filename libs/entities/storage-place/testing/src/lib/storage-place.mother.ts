import type { StoragePlace } from '@marketplace/entities/storage-place/model';

/**
 * Believable storage places, the same every time. Say only what the test is about:
 * `storagePlaceMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const storagePlaceMother = {
  build: (changes: Partial<StoragePlace> = {}): StoragePlace => ({
    ...create(0),
    ...changes,
  }),
  list: (
    count: number,
    changes: Partial<StoragePlace> = {},
  ): readonly StoragePlace[] =>
    Array.from({ length: count }, (_, n) => ({ ...create(n), ...changes })),
};

const pick = <T>(all: readonly T[], n: number): T => all[n % all.length];

/** Every one gets a name of its own: a second "Comet" is "Comet 2". */
const numbered = (all: readonly string[], n: number) =>
  n < all.length ? all[n] : `${pick(all, n)} ${Math.floor(n / all.length) + 1}`;

/** Spread over the whole range, and the same every time. */
const between = (low: number, high: number, n: number, digits = 0) =>
  Number((low + (high - low) * ((0.37 + n * 0.618) % 1)).toFixed(digits));

function create(n: number): StoragePlace {
  return {
    id: `demo:${n + 1}`,
    status: pick(['open', 'blocked', 'closed'] as const, n),
    code: numbered(['A-01-1', 'A-01-2', 'B-02-1', 'C-03-3'], n),
    zone: pick(
      [
        'shelf',
        'bulk',
        'cold',
        'locked',
        'goods-in',
        'dispatch',
        'returns',
        'shop',
      ] as const,
      n,
    ),
    storeId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    storeName:
      n % 4 === 3
        ? undefined
        : pick(['Eastmere store', 'Northfield store', 'Lindenau store'], n),
    capacity: between(80, 200, n),
    used: between(0, 80, n),
    column: between(1, 12, n),
    row: between(1, 6, n),
    note:
      n % 4 === 3
        ? undefined
        : pick(['The lamp is broken', 'Only for pallets'], n),
  };
}
