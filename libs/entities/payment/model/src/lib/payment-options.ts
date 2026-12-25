import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const PAYMENT_STATUSES = [
  {
    value: 'pending',
    label: 'In progress',
    tone: 'neutral',
    next: ['authorized', 'paid', 'failed', 'cancelled'],
    isOpen: true,
  },
  {
    value: 'authorized',
    label: 'Reserved',
    tone: 'primary',
    next: ['paid', 'cancelled'],
    isOpen: true,
    step: 'Approve',
  },
  {
    value: 'paid',
    label: 'Paid',
    tone: 'success',
    next: ['partly-refunded', 'refunded', 'disputed'],
    step: 'Mark as paid',
  },
  {
    value: 'partly-refunded',
    label: 'Partly refunded',
    tone: 'warning',
    next: ['refunded'],
  },
  {
    value: 'refunded',
    label: 'Refunded',
    tone: 'neutral',
    next: [],
    step: 'Pay it back',
    isFinal: true,
  },
  {
    value: 'disputed',
    label: 'Disputed',
    tone: 'danger',
    next: ['paid', 'refunded'],
    isOpen: true,
    step: 'Dispute it',
  },
  { value: 'failed', label: 'Failed', tone: 'danger', next: ['pending'] },
  {
    value: 'cancelled',
    label: 'Cancelled',
    tone: 'neutral',
    next: [],
    step: 'Cancel',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type PaymentStatus = ChoiceIn<typeof PAYMENT_STATUSES>;

export const PAYMENT_PURPOSE_OPTIONS = [
  { value: 'order', label: 'Order', tone: 'neutral' },
  { value: 'deposit', label: 'Deposit', tone: 'warning' },
  { value: 'subscription', label: 'Subscription', tone: 'neutral' },
  { value: 'gift-card', label: 'Gift card', tone: 'success' },
  { value: 'auction', label: 'Auction', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type PaymentPurpose = ChoiceIn<typeof PAYMENT_PURPOSE_OPTIONS>;

export const PAYMENT_METHOD_OPTIONS = [
  { value: 'card', label: 'Card', tone: 'neutral' },
  { value: 'bank-transfer', label: 'Bank transfer', tone: 'neutral' },
  { value: 'wallet', label: 'Wallet', tone: 'neutral' },
  { value: 'gift-card', label: 'Gift card', tone: 'neutral' },
  { value: 'installments', label: 'Installments', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type PaymentMethod = ChoiceIn<typeof PAYMENT_METHOD_OPTIONS>;
