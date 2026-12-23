/** One of a few answers. The label is in English, for the `text` pipe. */
export interface ConsignmentOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type ConsignmentStatus =
  | 'offered'
  | 'accepted'
  | 'listed'
  | 'sold'
  | 'declined'
  | 'returned';

/** In the order things usually go. */
export const CONSIGNMENT_STATUSES: readonly ConsignmentOption<ConsignmentStatus>[] =
  [
    { value: 'offered', label: 'Offered', tone: 'primary' },
    { value: 'accepted', label: 'Accepted', tone: 'success' },
    { value: 'listed', label: 'In a sale', tone: 'warning' },
    { value: 'sold', label: 'Sold', tone: 'success' },
    { value: 'declined', label: 'Declined', tone: 'neutral' },
    { value: 'returned', label: 'Given back', tone: 'neutral' },
  ];

/** How to show an answer: `consignmentOption(CONSIGNMENT_STATUSES, consignment.status)`. */
export function consignmentOption<Value extends string>(
  options: readonly ConsignmentOption<Value>[],
  value: Value,
): ConsignmentOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
