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
    next: ['lost', 'withdrawn'],
    isOpen: true,
  },
  { value: 'won', label: 'Won', tone: 'success', next: [] },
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
