import type { StockMovement } from '@marketplace/entities/stock-movement/model';

/**
 * Believable stock movements, the same every time. Say only what the test is about:
 * `stockMovementMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const stockMovementMother = {
  build: (changes: Partial<StockMovement> = {}): StockMovement => ({
    ...create(0),
    ...changes,
  }),
  list: (
    count: number,
    changes: Partial<StockMovement> = {},
  ): readonly StockMovement[] =>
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

function create(n: number): StockMovement {
  return {
    id: `demo:${n + 1}`,
    status: pick(['done', 'planned', 'cancelled'] as const, n),
    stockItemId: `demo:${(n % 7) + 1}`,
    stockItemName: pick(
      ['Comet 3', 'Harbour loft', 'Orrin workbench', 'Fennel field kit'],
      n,
    ),
    kind: pick(
      [
        'received',
        'sold',
        'moved',
        'counted',
        'returned',
        'written-off',
      ] as const,
      n,
    ),
    quantity: between(1, 20, n),
    byId: `demo:${(n % 7) + 1}`,
    byName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    fromPlaceId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    fromPlaceName:
      n % 4 === 3
        ? undefined
        : pick(['A-01-1', 'A-01-2', 'B-02-1', 'C-03-3'], n),
    toPlaceId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    toPlaceName:
      n % 4 === 3
        ? undefined
        : pick(['A-01-1', 'A-01-2', 'B-02-1', 'C-03-3'], n),
    reason:
      n % 4 === 3
        ? undefined
        : pick(['Dropped from the shelf.', 'Made room for the season.'], n),
    movedAt: daysFromStart(between(-90, 0, n)),
  };
}
