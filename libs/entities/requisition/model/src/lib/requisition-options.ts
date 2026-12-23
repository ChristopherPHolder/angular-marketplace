/** One of a few answers. The label is in English, for the `text` pipe. */
export interface RequisitionOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type RequisitionStatus =
  | 'draft'
  | 'waiting'
  | 'approved'
  | 'rejected'
  | 'ordered'
  | 'cancelled';

/** In the order things usually go. */
export const REQUISITION_STATUSES: readonly RequisitionOption<RequisitionStatus>[] =
  [
    { value: 'draft', label: 'Draft', tone: 'neutral' },
    { value: 'waiting', label: 'To approve', tone: 'warning' },
    { value: 'approved', label: 'Approved', tone: 'success' },
    { value: 'rejected', label: 'Declined', tone: 'danger' },
    { value: 'ordered', label: 'Ordered', tone: 'primary' },
    { value: 'cancelled', label: 'Cancelled', tone: 'neutral' },
  ];

/** How to show an answer: `requisitionOption(REQUISITION_STATUSES, requisition.status)`. */
export function requisitionOption<Value extends string>(
  options: readonly RequisitionOption<Value>[],
  value: Value,
): RequisitionOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
