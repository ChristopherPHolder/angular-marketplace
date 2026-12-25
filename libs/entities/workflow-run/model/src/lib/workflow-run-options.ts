import type { ChoiceIn, KindStatus } from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const WORKFLOW_RUN_STATUSES = [
  {
    value: 'running',
    label: 'Running',
    tone: 'primary',
    next: ['waiting', 'done', 'failed', 'stopped'],
    isOpen: true,
    step: 'Start',
  },
  {
    value: 'waiting',
    label: 'Waiting',
    tone: 'warning',
    next: ['running', 'done', 'failed', 'stopped'],
    isOpen: true,
    step: 'Wait for an answer',
  },
  {
    value: 'done',
    label: 'Done',
    tone: 'success',
    next: [],
    step: 'Mark as done',
  },
  {
    value: 'failed',
    label: 'Failed',
    tone: 'danger',
    next: ['running', 'stopped'],
    isOpen: true,
  },
  { value: 'stopped', label: 'Stopped', tone: 'neutral', next: [] },
] as const satisfies readonly KindStatus[];

export type WorkflowRunStatus = ChoiceIn<typeof WORKFLOW_RUN_STATUSES>;
