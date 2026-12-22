/** One of a few answers. The label is in English, for the `text` pipe. */
export interface PayoutOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type PayoutStatus =
  | 'scheduled'
  | 'held'
  | 'sent'
  | 'paid'
  | 'failed'
  | 'cancelled';

/** In the order things usually go. */
export const PAYOUT_STATUSES: readonly PayoutOption<PayoutStatus>[] = [
  { value: 'scheduled', label: 'Planned', tone: 'neutral' },
  { value: 'held', label: 'On hold', tone: 'warning' },
  { value: 'sent', label: 'On its way', tone: 'primary' },
  { value: 'paid', label: 'Arrived', tone: 'success' },
  { value: 'failed', label: 'Failed', tone: 'danger' },
  { value: 'cancelled', label: 'Cancelled', tone: 'neutral' },
];

export type PayoutSpeed = 'standard' | 'instant';

export const PAYOUT_SPEED_OPTIONS: readonly PayoutOption<PayoutSpeed>[] = [
  { value: 'standard', label: 'Standard', tone: 'neutral' },
  { value: 'instant', label: 'Instant', tone: 'primary' },
];

/** How to show an answer: `payoutOption(PAYOUT_STATUSES, payout.status)`. */
export function payoutOption<Value extends string>(
  options: readonly PayoutOption<Value>[],
  value: Value,
): PayoutOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
