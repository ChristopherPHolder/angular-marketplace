/** One of a few answers. The label is in English, for the `text` pipe. */
export interface InvoiceOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type InvoiceStatus = 'draft' | 'open' | 'overdue' | 'paid' | 'cancelled';

/** In the order things usually go. */
export const INVOICE_STATUSES: readonly InvoiceOption<InvoiceStatus>[] = [
  { value: 'draft', label: 'Draft', tone: 'neutral' },
  { value: 'open', label: 'Open', tone: 'warning' },
  { value: 'overdue', label: 'Overdue', tone: 'danger' },
  { value: 'paid', label: 'Paid', tone: 'success' },
  { value: 'cancelled', label: 'Cancelled', tone: 'neutral' },
];

export type InvoiceKind = 'purchase' | 'fees' | 'subscription' | 'credit-note';

export const INVOICE_KIND_OPTIONS: readonly InvoiceOption<InvoiceKind>[] = [
  { value: 'purchase', label: 'Purchase', tone: 'neutral' },
  { value: 'fees', label: 'Fees', tone: 'neutral' },
  { value: 'subscription', label: 'Subscription', tone: 'neutral' },
  { value: 'credit-note', label: 'Credit note', tone: 'warning' },
];

/** How to show an answer: `invoiceOption(INVOICE_STATUSES, invoice.status)`. */
export function invoiceOption<Value extends string>(
  options: readonly InvoiceOption<Value>[],
  value: Value,
): InvoiceOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
