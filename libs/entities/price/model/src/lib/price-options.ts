/** One of a few answers. The label is in English, for the `text` pipe. */
export interface PriceOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type PricePer =
  | 'once'
  | 'hour'
  | 'night'
  | 'week'
  | 'month'
  | 'year'
  | 'kilogram';

export const PRICE_PER_OPTIONS: readonly PriceOption<PricePer>[] = [
  { value: 'once', label: 'Once', tone: 'neutral' },
  { value: 'hour', label: 'Hour', tone: 'neutral' },
  { value: 'night', label: 'Night', tone: 'neutral' },
  { value: 'week', label: 'Week', tone: 'neutral' },
  { value: 'month', label: 'Month', tone: 'neutral' },
  { value: 'year', label: 'Year', tone: 'neutral' },
  { value: 'kilogram', label: 'Kilogram', tone: 'neutral' },
];

/** How to show an answer: `priceOption(PRICE_…_OPTIONS, price.…)`. */
export function priceOption<Value extends string>(
  options: readonly PriceOption<Value>[],
  value: Value,
): PriceOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
