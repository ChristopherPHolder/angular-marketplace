import type { ChoiceIn, KindStatus } from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const TILL_STATUSES = [
  {
    value: 'closed',
    label: 'Closed',
    tone: 'neutral',
    next: ['open'],
    step: 'Close',
    isFinal: true,
  },
  {
    value: 'open',
    label: 'Open',
    tone: 'success',
    next: ['closed'],
    isOpen: true,
    step: 'Open again',
  },
] as const satisfies readonly KindStatus[];

export type TillStatus = ChoiceIn<typeof TILL_STATUSES>;
