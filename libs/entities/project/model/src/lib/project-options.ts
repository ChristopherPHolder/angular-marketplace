import type { ChoiceIn, KindStatus } from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const PROJECT_STATUSES = [
  {
    value: 'planned',
    label: 'Planned',
    tone: 'neutral',
    next: ['running', 'cancelled'],
    isOpen: true,
    step: 'Plan it',
  },
  {
    value: 'running',
    label: 'Under way',
    tone: 'primary',
    next: ['paused', 'done', 'cancelled'],
    isOpen: true,
    step: 'Start',
  },
  {
    value: 'paused',
    label: 'On hold',
    tone: 'warning',
    next: ['running', 'cancelled'],
    isOpen: true,
    step: 'Pause',
  },
  {
    value: 'done',
    label: 'Done',
    tone: 'success',
    next: [],
    step: 'Mark as done',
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

export type ProjectStatus = ChoiceIn<typeof PROJECT_STATUSES>;
