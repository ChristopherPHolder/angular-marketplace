/** One of a few answers. The label is in English, for the `text` pipe. */
export interface PaymentOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type PaymentStatus =
  | 'pending'
  | 'authorized'
  | 'paid'
  | 'partly-refunded'
  | 'refunded'
  | 'disputed'
  | 'failed'
  | 'cancelled';

/** In the order things usually go. */
export const PAYMENT_STATUSES: readonly PaymentOption<PaymentStatus>[] = [
  { value: 'pending', label: 'In progress', tone: 'neutral' },
  { value: 'authorized', label: 'Reserved', tone: 'primary' },
  { value: 'paid', label: 'Paid', tone: 'success' },
  { value: 'partly-refunded', label: 'Partly refunded', tone: 'warning' },
  { value: 'refunded', label: 'Refunded', tone: 'neutral' },
  { value: 'disputed', label: 'Disputed', tone: 'danger' },
  { value: 'failed', label: 'Failed', tone: 'danger' },
  { value: 'cancelled', label: 'Cancelled', tone: 'neutral' },
];

export type PaymentPurpose =
  | 'order'
  | 'deposit'
  | 'subscription'
  | 'gift-card'
  | 'auction';

export const PAYMENT_PURPOSE_OPTIONS: readonly PaymentOption<PaymentPurpose>[] =
  [
    { value: 'order', label: 'Order', tone: 'neutral' },
    { value: 'deposit', label: 'Deposit', tone: 'warning' },
    { value: 'subscription', label: 'Subscription', tone: 'neutral' },
    { value: 'gift-card', label: 'Gift card', tone: 'success' },
    { value: 'auction', label: 'Auction', tone: 'neutral' },
  ];

export type PaymentMethod =
  | 'card'
  | 'bank-transfer'
  | 'wallet'
  | 'gift-card'
  | 'installments';

export const PAYMENT_METHOD_OPTIONS: readonly PaymentOption<PaymentMethod>[] = [
  { value: 'card', label: 'Card', tone: 'neutral' },
  { value: 'bank-transfer', label: 'Bank transfer', tone: 'neutral' },
  { value: 'wallet', label: 'Wallet', tone: 'neutral' },
  { value: 'gift-card', label: 'Gift card', tone: 'neutral' },
  { value: 'installments', label: 'Installments', tone: 'neutral' },
];

/** How to show an answer: `paymentOption(PAYMENT_STATUSES, payment.status)`. */
export function paymentOption<Value extends string>(
  options: readonly PaymentOption<Value>[],
  value: Value,
): PaymentOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
