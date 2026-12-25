import type { ChoiceIn, KindStatus } from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const LIVE_SHOW_STATUSES = [
  {
    value: 'scheduled',
    label: 'Announced',
    tone: 'neutral',
    next: ['live', 'cancelled'],
    isOpen: true,
    step: 'Schedule again',
  },
  {
    value: 'live',
    label: 'Live now',
    tone: 'danger',
    next: ['ended'],
    isOpen: true,
    step: 'Put it online',
  },
  {
    value: 'ended',
    label: 'Ended',
    tone: 'neutral',
    next: [],
    step: 'End it',
    isFinal: true,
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

export type LiveShowStatus = ChoiceIn<typeof LIVE_SHOW_STATUSES>;
