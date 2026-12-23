import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { StockMovement } from '@marketplace/entities/stock-movement/model';

/** Without what is worked out each time: names that follow from the rest. */
export type StockMovementRecord = Omit<
  StockMovement,
  'stockItemName' | 'byName' | 'fromPlaceName' | 'toPlaceName'
>;

const KINDS = [
  'received',
  'sold',
  'sold',
  'moved',
  'sold',
  'counted',
  'returned',
  'written-off',
] as const;

/** Stock movements on the first day, the same ones every time the server starts. */
export function makeStockMovements(
  demo: DemoStart,
  chance: Chance,
): readonly StockMovementRecord[] {
  const { stock, employees } = demo.world.company;
  return count(160, (number) => {
    const { id: stockItemId, placeId } = stock[(number * 7) % stock.length];
    const kind = KINDS[number % KINDS.length];
    const status =
      number % 11 === 0
        ? ('planned' as const)
        : number % 17 === 0
          ? ('cancelled' as const)
          : ('done' as const);
    return {
      id: `demo:${number}`,
      stockItemId,
      kind,
      status,
      quantity: chance.between(1, 12),
      byId: employees[number % employees.length].id,
      fromPlaceId: kind === 'moved' || kind === 'sold' ? placeId : undefined,
      toPlaceId:
        kind === 'moved'
          ? `demo:${(Number(placeId.slice(5)) % 36) + 1}`
          : kind === 'received'
            ? placeId
            : undefined,
      reason:
        kind === 'written-off'
          ? 'Dropped from the shelf.'
          : kind === 'counted'
            ? 'Stocktaking.'
            : undefined,
      movedAt: demo.at(status === 'planned' ? 0 : -chance.mostlyLow(0.1, 90)),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
