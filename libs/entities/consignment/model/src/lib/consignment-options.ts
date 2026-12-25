import type { ChoiceIn, KindStatus } from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const CONSIGNMENT_STATUSES = [
  {
    value: 'offered',
    label: 'Offered',
    tone: 'primary',
    next: ['accepted', 'declined'],
    isOpen: true,
    step: 'Offer it',
  },
  {
    value: 'accepted',
    label: 'Accepted',
    tone: 'success',
    next: ['listed', 'returned'],
    isOpen: true,
    step: 'Accept',
  },
  {
    value: 'listed',
    label: 'In a sale',
    tone: 'warning',
    next: ['sold', 'returned'],
    isOpen: true,
    step: 'Put it in a sale',
  },
  {
    value: 'sold',
    label: 'Sold',
    tone: 'success',
    next: [],
    step: 'Mark as sold',
  },
  {
    value: 'declined',
    label: 'Declined',
    tone: 'neutral',
    next: [],
    step: 'Decline',
    isFinal: true,
  },
  {
    value: 'returned',
    label: 'Given back',
    tone: 'neutral',
    next: [],
    step: 'Send it back',
  },
] as const satisfies readonly KindStatus[];

export type ConsignmentStatus = ChoiceIn<typeof CONSIGNMENT_STATUSES>;
