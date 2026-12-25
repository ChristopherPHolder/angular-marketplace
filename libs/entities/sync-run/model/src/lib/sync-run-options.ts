import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const SYNC_RUN_STATUSES = [
  {
    value: 'running',
    label: 'Running',
    tone: 'primary',
    next: ['succeeded', 'failed'],
    isOpen: true,
    step: 'Start',
  },
  { value: 'succeeded', label: 'Succeeded', tone: 'success', next: [] },
  {
    value: 'failed',
    label: 'Failed',
    tone: 'danger',
    next: ['running'],
    isOpen: true,
  },
] as const satisfies readonly KindStatus[];

export type SyncRunStatus = ChoiceIn<typeof SYNC_RUN_STATUSES>;

export const SYNC_RUN_DIRECTION_OPTIONS = [
  { value: 'in', label: 'Brought in', tone: 'primary' },
  { value: 'out', label: 'Sent out', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type SyncRunDirection = ChoiceIn<typeof SYNC_RUN_DIRECTION_OPTIONS>;
