/** One of a few answers. The label is in English, for the `text` pipe. */
export interface SubscriptionOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type SubscriptionStatus =
  | 'trial'
  | 'active'
  | 'paused'
  | 'overdue'
  | 'cancelled';

/** In the order things usually go. */
export const SUBSCRIPTION_STATUSES: readonly SubscriptionOption<SubscriptionStatus>[] =
  [
    { value: 'trial', label: 'Trying it', tone: 'primary' },
    { value: 'active', label: 'Active', tone: 'success' },
    { value: 'paused', label: 'Paused', tone: 'warning' },
    { value: 'overdue', label: 'Payment failed', tone: 'danger' },
    { value: 'cancelled', label: 'Cancelled', tone: 'neutral' },
  ];

export type SubscriptionPeriod = 'month' | 'quarter' | 'year';

export const SUBSCRIPTION_PERIOD_OPTIONS: readonly SubscriptionOption<SubscriptionPeriod>[] =
  [
    { value: 'month', label: 'Monthly', tone: 'neutral' },
    { value: 'quarter', label: 'Every three months', tone: 'neutral' },
    { value: 'year', label: 'Yearly', tone: 'neutral' },
  ];

/** How to show an answer: `subscriptionOption(SUBSCRIPTION_STATUSES, subscription.status)`. */
export function subscriptionOption<Value extends string>(
  options: readonly SubscriptionOption<Value>[],
  value: Value,
): SubscriptionOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
