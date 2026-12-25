import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const QUOTE_STATUSES = [
  {
    value: 'requested',
    label: 'Requested',
    tone: 'neutral',
    next: ['offered', 'declined'],
    isOpen: true,
  },
  {
    value: 'offered',
    label: 'Offered',
    tone: 'primary',
    next: ['accepted', 'declined', 'expired'],
    isOpen: true,
    step: 'Offer it',
  },
  {
    value: 'accepted',
    label: 'Accepted',
    tone: 'success',
    next: [],
    step: 'Accept',
  },
  {
    value: 'declined',
    label: 'Declined',
    tone: 'danger',
    next: [],
    step: 'Decline',
    isFinal: true,
  },
  {
    value: 'expired',
    label: 'Expired',
    tone: 'neutral',
    next: ['requested'],
    step: 'Mark as expired',
  },
] as const satisfies readonly KindStatus[];

export type QuoteStatus = ChoiceIn<typeof QUOTE_STATUSES>;

export const QUOTE_KIND_OPTIONS = [
  { value: 'loan', label: 'Loan', tone: 'primary' },
  { value: 'insurance', label: 'Insurance', tone: 'success' },
  { value: 'transport', label: 'Transport', tone: 'neutral' },
  { value: 'inspection', label: 'Inspection', tone: 'neutral' },
  { value: 'valuation', label: 'Valuation', tone: 'neutral' },
  { value: 'paperwork', label: 'Paperwork', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type QuoteKind = ChoiceIn<typeof QUOTE_KIND_OPTIONS>;
