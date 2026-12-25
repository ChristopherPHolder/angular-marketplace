import type { ChoiceIn, KindStatus } from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const OFFER_STATUSES = [
  {
    value: 'open',
    label: 'Waiting for an answer',
    tone: 'warning',
    next: ['countered', 'accepted', 'declined', 'withdrawn', 'expired'],
    isOpen: true,
    step: 'Open again',
  },
  {
    value: 'countered',
    label: 'Counter-offer',
    tone: 'primary',
    next: ['accepted', 'declined', 'withdrawn', 'expired'],
    isOpen: true,
    step: 'Ask for more',
  },
  {
    value: 'accepted',
    label: 'Accepted',
    tone: 'success',
    next: ['paid', 'expired'],
    isOpen: true,
    step: 'Accept',
  },
  {
    value: 'paid',
    label: 'Paid',
    tone: 'success',
    next: [],
    step: 'Mark as paid',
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
    value: 'withdrawn',
    label: 'Withdrawn',
    tone: 'neutral',
    next: [],
    step: 'Withdraw',
    isFinal: true,
  },
  {
    value: 'expired',
    label: 'Expired',
    tone: 'neutral',
    next: [],
    step: 'Mark as expired',
  },
] as const satisfies readonly KindStatus[];

export type OfferStatus = ChoiceIn<typeof OFFER_STATUSES>;
