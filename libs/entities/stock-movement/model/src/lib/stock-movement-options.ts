/** One of a few answers. The label is in English, for the `text` pipe. */
export interface StockMovementOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type StockMovementStatus = 'planned' | 'done' | 'cancelled';

/** In the order things usually go. */
export const STOCK_MOVEMENT_STATUSES: readonly StockMovementOption<StockMovementStatus>[] =
  [
    { value: 'planned', label: 'Planned', tone: 'primary' },
    { value: 'done', label: 'Done', tone: 'success' },
    { value: 'cancelled', label: 'Cancelled', tone: 'neutral' },
  ];

export type StockMovementKind =
  | 'received'
  | 'sold'
  | 'moved'
  | 'counted'
  | 'returned'
  | 'written-off';

export const STOCK_MOVEMENT_KIND_OPTIONS: readonly StockMovementOption<StockMovementKind>[] =
  [
    { value: 'received', label: 'Goods in', tone: 'success' },
    { value: 'sold', label: 'Sold', tone: 'primary' },
    { value: 'moved', label: 'Moved', tone: 'neutral' },
    { value: 'counted', label: 'Counted', tone: 'warning' },
    { value: 'returned', label: 'Returned', tone: 'neutral' },
    { value: 'written-off', label: 'Written off', tone: 'danger' },
  ];

/** How to show an answer: `stockMovementOption(STOCK_MOVEMENT_STATUSES, stockMovement.status)`. */
export function stockMovementOption<Value extends string>(
  options: readonly StockMovementOption<Value>[],
  value: Value,
): StockMovementOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
