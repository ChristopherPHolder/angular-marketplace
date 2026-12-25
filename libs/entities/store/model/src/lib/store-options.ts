import type { ChoiceIn, KindStatus } from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const STORE_STATUSES = [
  {
    value: 'planned',
    label: 'Planned',
    tone: 'primary',
    next: ['open', 'closed'],
    isOpen: true,
    step: 'Plan it',
  },
  {
    value: 'open',
    label: 'Open',
    tone: 'success',
    next: ['on-a-break', 'closed'],
    step: 'Open again',
  },
  {
    value: 'on-a-break',
    label: 'Closed for now',
    tone: 'warning',
    next: ['open', 'closed'],
    isOpen: true,
    step: 'Take a break',
  },
  {
    value: 'closed',
    label: 'Closed for good',
    tone: 'neutral',
    next: [],
    step: 'Close',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type StoreStatus = ChoiceIn<typeof STORE_STATUSES>;
