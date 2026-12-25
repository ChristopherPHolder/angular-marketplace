import type { ChoiceIn, KindStatus } from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const COVER_STATUSES = [
  {
    value: 'quoted',
    label: 'Offered',
    tone: 'neutral',
    next: ['active', 'cancelled'],
    isOpen: true,
  },
  {
    value: 'active',
    label: 'Covered',
    tone: 'success',
    next: ['expired', 'cancelled'],
    isOpen: true,
    step: 'Make active',
  },
  {
    value: 'expired',
    label: 'Ran out',
    tone: 'warning',
    next: ['active'],
    step: 'Mark as expired',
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

export type CoverStatus = ChoiceIn<typeof COVER_STATUSES>;
