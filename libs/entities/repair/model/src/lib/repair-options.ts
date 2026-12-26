import type { ChoiceIn, KindStatus } from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const REPAIR_STATUSES = [
  {
    value: 'received',
    label: 'Received',
    tone: 'neutral',
    next: ['diagnosed', 'cancelled'],
    isOpen: true,
    step: 'Mark as received',
  },
  {
    value: 'diagnosed',
    label: 'Waiting for a yes',
    tone: 'warning',
    next: ['working', 'cancelled'],
    isOpen: true,
    step: 'Mark as diagnosed',
  },
  {
    value: 'working',
    label: 'In work',
    tone: 'primary',
    next: ['ready', 'cancelled'],
    isOpen: true,
    step: 'Start work',
  },
  {
    value: 'ready',
    label: 'Ready to collect',
    tone: 'success',
    next: ['returned'],
    isOpen: true,
    step: 'Ready for pickup',
  },
  {
    value: 'returned',
    label: 'Returned',
    tone: 'neutral',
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

export type RepairStatus = ChoiceIn<typeof REPAIR_STATUSES>;
