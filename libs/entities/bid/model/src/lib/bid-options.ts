import type { ChoiceIn, KindStatus } from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const BID_STATUSES = [
  {
    value: 'leading',
    label: 'Highest bid',
    tone: 'success',
    next: ['outbid', 'won', 'withdrawn'],
    isOpen: true,
  },
  {
    value: 'outbid',
    label: 'Outbid',
    tone: 'warning',
    // Whoever led can take their bid back, and then the one before counts.
    next: ['won', 'lost', 'withdrawn'],
    isOpen: true,
  },
  { value: 'won', label: 'Won', tone: 'success', next: ['paid'] },
  {
    value: 'paid',
    label: 'Paid',
    tone: 'success',
    next: [],
    step: 'Mark as paid',
  },
  { value: 'lost', label: 'Lost', tone: 'neutral', next: [] },
  {
    value: 'withdrawn',
    label: 'Withdrawn',
    tone: 'neutral',
    next: [],
    step: 'Withdraw',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type BidStatus = ChoiceIn<typeof BID_STATUSES>;
