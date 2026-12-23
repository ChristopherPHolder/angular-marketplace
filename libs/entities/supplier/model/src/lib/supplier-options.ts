/** One of a few answers. The label is in English, for the `text` pipe. */
export interface SupplierOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type SupplierStatus = 'proposed' | 'approved' | 'paused' | 'blocked';

/** In the order things usually go. */
export const SUPPLIER_STATUSES: readonly SupplierOption<SupplierStatus>[] = [
  { value: 'proposed', label: 'Proposed', tone: 'primary' },
  { value: 'approved', label: 'Approved', tone: 'success' },
  { value: 'paused', label: 'Paused', tone: 'warning' },
  { value: 'blocked', label: 'Blocked', tone: 'danger' },
];

/** How to show an answer: `supplierOption(SUPPLIER_STATUSES, supplier.status)`. */
export function supplierOption<Value extends string>(
  options: readonly SupplierOption<Value>[],
  value: Value,
): SupplierOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
