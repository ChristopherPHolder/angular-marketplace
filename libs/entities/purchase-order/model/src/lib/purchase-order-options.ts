/** One of a few answers. The label is in English, for the `text` pipe. */
export interface PurchaseOrderOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type PurchaseOrderStatus =
  | 'draft'
  | 'waiting'
  | 'approved'
  | 'ordered'
  | 'partly-received'
  | 'received'
  | 'cancelled';

/** In the order things usually go. */
export const PURCHASE_ORDER_STATUSES: readonly PurchaseOrderOption<PurchaseOrderStatus>[] =
  [
    { value: 'draft', label: 'Draft', tone: 'neutral' },
    { value: 'waiting', label: 'To approve', tone: 'warning' },
    { value: 'approved', label: 'Approved', tone: 'primary' },
    { value: 'ordered', label: 'Ordered', tone: 'primary' },
    { value: 'partly-received', label: 'Partly here', tone: 'warning' },
    { value: 'received', label: 'Received', tone: 'success' },
    { value: 'cancelled', label: 'Cancelled', tone: 'neutral' },
  ];

/** How to show an answer: `purchaseOrderOption(PURCHASE_ORDER_STATUSES, purchaseOrder.status)`. */
export function purchaseOrderOption<Value extends string>(
  options: readonly PurchaseOrderOption<Value>[],
  value: Value,
): PurchaseOrderOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
