import type { ChoiceIn, KindStatus } from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const RENTAL_STATUSES = [
  {
    value: 'reserved',
    label: 'Reserved',
    tone: 'neutral',
    next: ['out', 'cancelled'],
    isOpen: true,
  },
  {
    value: 'out',
    label: 'Picked up',
    tone: 'primary',
    next: ['late', 'returned'],
    isOpen: true,
  },
  {
    value: 'late',
    label: 'Late',
    tone: 'danger',
    next: ['returned'],
    isOpen: true,
  },
  {
    value: 'returned',
    label: 'Returned',
    tone: 'success',
    next: [],
    step: 'Send it back',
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

export type RentalStatus = ChoiceIn<typeof RENTAL_STATUSES>;
