import type { ChoiceIn, KindStatus } from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const CARRIER_STATUSES = [
  {
    value: 'setup',
    label: 'Being set up',
    tone: 'neutral',
    next: ['active', 'ended'],
    isOpen: true,
  },
  {
    value: 'active',
    label: 'In use',
    tone: 'success',
    next: ['paused', 'ended'],
    step: 'Make active',
  },
  {
    value: 'paused',
    label: 'Paused',
    tone: 'warning',
    next: ['active', 'ended'],
    isOpen: true,
    step: 'Pause',
  },
  {
    value: 'ended',
    label: 'Ended',
    tone: 'neutral',
    next: [],
    step: 'End it',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type CarrierStatus = ChoiceIn<typeof CARRIER_STATUSES>;
