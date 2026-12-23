/** One of a few answers. The label is in English, for the `text` pipe. */
export interface PriceListOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type PriceListStatus = 'draft' | 'active' | 'expired';

/** In the order things usually go. */
export const PRICE_LIST_STATUSES: readonly PriceListOption<PriceListStatus>[] =
  [
    { value: 'draft', label: 'Draft', tone: 'neutral' },
    { value: 'active', label: 'In use', tone: 'success' },
    { value: 'expired', label: 'Expired', tone: 'warning' },
  ];

/** How to show an answer: `priceListOption(PRICE_LIST_STATUSES, priceList.status)`. */
export function priceListOption<Value extends string>(
  options: readonly PriceListOption<Value>[],
  value: Value,
): PriceListOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
