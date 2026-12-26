import type { ChoiceIn, KindStatus } from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const EXPERIMENT_STATUSES = [
  {
    value: 'draft',
    label: 'Draft',
    tone: 'neutral',
    next: ['running'],
    isOpen: true,
    step: 'Back to draft',
  },
  {
    value: 'running',
    label: 'Running',
    tone: 'primary',
    next: ['paused', 'finished'],
    isOpen: true,
    step: 'Start',
  },
  {
    value: 'paused',
    label: 'Paused',
    tone: 'warning',
    next: ['running', 'finished'],
    isOpen: true,
    step: 'Pause',
  },
  {
    value: 'finished',
    label: 'Finished',
    tone: 'success',
    next: [],
    step: 'Finish',
  },
] as const satisfies readonly KindStatus[];

export type ExperimentStatus = ChoiceIn<typeof EXPERIMENT_STATUSES>;
