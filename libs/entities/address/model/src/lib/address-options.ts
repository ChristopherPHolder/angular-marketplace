/** One of a few answers. The label is in English, for the `text` pipe. */
export interface AddressOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type AddressUse = 'delivery' | 'billing' | 'pickup';

export const ADDRESS_USE_OPTIONS: readonly AddressOption<AddressUse>[] = [
  { value: 'delivery', label: 'Delivery', tone: 'primary' },
  { value: 'billing', label: 'Invoices', tone: 'neutral' },
  { value: 'pickup', label: 'Pickup', tone: 'success' },
];

/** How to show an answer: `addressOption(ADDRESS_…_OPTIONS, address.…)`. */
export function addressOption<Value extends string>(
  options: readonly AddressOption<Value>[],
  value: Value,
): AddressOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
