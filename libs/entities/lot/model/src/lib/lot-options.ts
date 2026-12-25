import type { ChoiceIn, KindStatus } from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const LOT_STATUSES = [
  {
    value: 'draft',
    label: 'Being described',
    tone: 'neutral',
    next: ['open', 'withdrawn'],
    isOpen: true,
    step: 'Back to draft',
  },
  {
    value: 'open',
    label: 'Open for bids',
    tone: 'success',
    next: ['sold', 'unsold', 'withdrawn'],
    isOpen: true,
    step: 'Open again',
  },
  {
    value: 'sold',
    label: 'Sold',
    tone: 'primary',
    next: ['settled'],
    isOpen: true,
    step: 'Mark as sold',
  },
  {
    value: 'settled',
    label: 'Settled',
    tone: 'neutral',
    next: [],
    step: 'Settle',
  },
  {
    value: 'unsold',
    label: 'Not sold',
    tone: 'warning',
    next: ['open'],
    isOpen: true,
  },
  {
    value: 'withdrawn',
    label: 'Withdrawn',
    tone: 'danger',
    next: [],
    step: 'Withdraw',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type LotStatus = ChoiceIn<typeof LOT_STATUSES>;
