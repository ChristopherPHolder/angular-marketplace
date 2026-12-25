import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const SUBSCRIPTION_STATUSES = [
  {
    value: 'trial',
    label: 'Trying it',
    tone: 'primary',
    next: ['active', 'cancelled'],
    isOpen: true,
  },
  {
    value: 'active',
    label: 'Active',
    tone: 'success',
    next: ['paused', 'overdue', 'cancelled'],
    isOpen: true,
    step: 'Make active',
  },
  {
    value: 'paused',
    label: 'Paused',
    tone: 'warning',
    next: ['active', 'cancelled'],
    isOpen: true,
    step: 'Pause',
  },
  {
    value: 'overdue',
    label: 'Payment failed',
    tone: 'danger',
    next: ['active', 'cancelled'],
    isOpen: true,
    step: 'Mark as overdue',
  },
  {
    value: 'cancelled',
    label: 'Cancelled',
    tone: 'neutral',
    next: [],
    step: 'Cancel',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type SubscriptionStatus = ChoiceIn<typeof SUBSCRIPTION_STATUSES>;

export const SUBSCRIPTION_PERIOD_OPTIONS = [
  { value: 'month', label: 'Monthly', tone: 'neutral' },
  { value: 'quarter', label: 'Every three months', tone: 'neutral' },
  { value: 'year', label: 'Yearly', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type SubscriptionPeriod = ChoiceIn<typeof SUBSCRIPTION_PERIOD_OPTIONS>;
