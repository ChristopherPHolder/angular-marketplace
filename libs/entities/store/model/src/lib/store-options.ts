/** One of a few answers. The label is in English, for the `text` pipe. */
export interface StoreOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type StoreStatus = 'planned' | 'open' | 'on-a-break' | 'closed';

/** In the order things usually go. */
export const STORE_STATUSES: readonly StoreOption<StoreStatus>[] = [
  { value: 'planned', label: 'Planned', tone: 'primary' },
  { value: 'open', label: 'Open', tone: 'success' },
  { value: 'on-a-break', label: 'Closed for now', tone: 'warning' },
  { value: 'closed', label: 'Closed for good', tone: 'neutral' },
];

/** How to show an answer: `storeOption(STORE_STATUSES, store.status)`. */
export function storeOption<Value extends string>(
  options: readonly StoreOption<Value>[],
  value: Value,
): StoreOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
