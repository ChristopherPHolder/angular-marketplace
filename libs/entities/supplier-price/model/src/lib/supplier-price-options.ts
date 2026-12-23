/** One of a few answers. The label is in English, for the `text` pipe. */
export interface SupplierPriceOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type SupplierPriceStatus = 'asked' | 'offered' | 'agreed' | 'ended';

/** In the order things usually go. */
export const SUPPLIER_PRICE_STATUSES: readonly SupplierPriceOption<SupplierPriceStatus>[] =
  [
    { value: 'asked', label: 'Asked for', tone: 'neutral' },
    { value: 'offered', label: 'Offered', tone: 'primary' },
    { value: 'agreed', label: 'Agreed', tone: 'success' },
    { value: 'ended', label: 'No longer valid', tone: 'neutral' },
  ];

/** How to show an answer: `supplierPriceOption(SUPPLIER_PRICE_STATUSES, supplierPrice.status)`. */
export function supplierPriceOption<Value extends string>(
  options: readonly SupplierPriceOption<Value>[],
  value: Value,
): SupplierPriceOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
