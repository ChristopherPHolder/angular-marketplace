/** One of a few answers. The label is in English, for the `text` pipe. */
export interface MarketOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type MarketStatus = 'draft' | 'live' | 'maintenance' | 'closed';

/** In the order things usually go. */
export const MARKET_STATUSES: readonly MarketOption<MarketStatus>[] = [
  { value: 'draft', label: 'Not open yet', tone: 'neutral' },
  { value: 'live', label: 'Open', tone: 'success' },
  { value: 'maintenance', label: 'Maintenance', tone: 'warning' },
  { value: 'closed', label: 'Closed', tone: 'neutral' },
];

/** How to show an answer: `marketOption(MARKET_STATUSES, market.status)`. */
export function marketOption<Value extends string>(
  options: readonly MarketOption<Value>[],
  value: Value,
): MarketOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
