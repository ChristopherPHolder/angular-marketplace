/** One of a few answers. The label is in English, for the `text` pipe. */
export interface StockItemOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type StockItemStatus =
  | 'available'
  | 'checking'
  | 'blocked'
  | 'written-off';

/** In the order things usually go. */
export const STOCK_ITEM_STATUSES: readonly StockItemOption<StockItemStatus>[] =
  [
    { value: 'available', label: 'Available', tone: 'success' },
    { value: 'checking', label: 'Being checked', tone: 'warning' },
    { value: 'blocked', label: 'Blocked', tone: 'danger' },
    { value: 'written-off', label: 'Written off', tone: 'neutral' },
  ];

/** How to show an answer: `stockItemOption(STOCK_ITEM_STATUSES, stockItem.status)`. */
export function stockItemOption<Value extends string>(
  options: readonly StockItemOption<Value>[],
  value: Value,
): StockItemOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
