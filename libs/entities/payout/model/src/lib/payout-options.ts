import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const PAYOUT_STATUSES = [
  {
    value: 'scheduled',
    label: 'Planned',
    tone: 'neutral',
    next: ['sent', 'held', 'cancelled'],
    isOpen: true,
    step: 'Schedule again',
  },
  {
    value: 'held',
    label: 'On hold',
    tone: 'warning',
    next: ['scheduled', 'cancelled'],
    isOpen: true,
  },
  {
    value: 'sent',
    label: 'On its way',
    tone: 'primary',
    next: ['paid', 'failed'],
    isOpen: true,
    step: 'Mark as sent',
  },
  {
    value: 'paid',
    label: 'Arrived',
    tone: 'success',
    next: [],
    step: 'Mark as paid',
  },
  {
    value: 'failed',
    label: 'Failed',
    tone: 'danger',
    next: ['scheduled'],
    isOpen: true,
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

export type PayoutStatus = ChoiceIn<typeof PAYOUT_STATUSES>;

export const PAYOUT_SPEED_OPTIONS = [
  { value: 'standard', label: 'Standard', tone: 'neutral' },
  { value: 'instant', label: 'Instant', tone: 'primary' },
] as const satisfies readonly KindChoice[];

export type PayoutSpeed = ChoiceIn<typeof PAYOUT_SPEED_OPTIONS>;
