/** One of a few answers. The label is in English, for the `text` pipe. */
export interface RentalOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type RentalStatus =
  | 'reserved'
  | 'out'
  | 'late'
  | 'returned'
  | 'cancelled';

/** In the order things usually go. */
export const RENTAL_STATUSES: readonly RentalOption<RentalStatus>[] = [
  { value: 'reserved', label: 'Reserved', tone: 'neutral' },
  { value: 'out', label: 'Picked up', tone: 'primary' },
  { value: 'late', label: 'Late', tone: 'danger' },
  { value: 'returned', label: 'Returned', tone: 'success' },
  { value: 'cancelled', label: 'Cancelled', tone: 'neutral' },
];

/** How to show an answer: `rentalOption(RENTAL_STATUSES, rental.status)`. */
export function rentalOption<Value extends string>(
  options: readonly RentalOption<Value>[],
  value: Value,
): RentalOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
