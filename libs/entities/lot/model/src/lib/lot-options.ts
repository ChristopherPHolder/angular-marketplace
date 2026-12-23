/** One of a few answers. The label is in English, for the `text` pipe. */
export interface LotOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type LotStatus =
  | 'draft'
  | 'open'
  | 'sold'
  | 'settled'
  | 'unsold'
  | 'withdrawn';

/** In the order things usually go. */
export const LOT_STATUSES: readonly LotOption<LotStatus>[] = [
  { value: 'draft', label: 'Being described', tone: 'neutral' },
  { value: 'open', label: 'Open for bids', tone: 'success' },
  { value: 'sold', label: 'Sold', tone: 'primary' },
  { value: 'settled', label: 'Settled', tone: 'neutral' },
  { value: 'unsold', label: 'Not sold', tone: 'warning' },
  { value: 'withdrawn', label: 'Withdrawn', tone: 'danger' },
];

/** How to show an answer: `lotOption(LOT_STATUSES, lot.status)`. */
export function lotOption<Value extends string>(
  options: readonly LotOption<Value>[],
  value: Value,
): LotOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
