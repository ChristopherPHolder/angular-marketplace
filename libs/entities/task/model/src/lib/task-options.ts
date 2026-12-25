import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const TASK_STATUSES = [
  {
    value: 'open',
    label: 'Open',
    tone: 'primary',
    next: ['doing', 'done', 'cancelled'],
    isOpen: true,
    step: 'Open again',
  },
  {
    value: 'doing',
    label: 'In progress',
    tone: 'warning',
    next: ['waiting', 'done', 'open'],
    isOpen: true,
    step: 'Start on it',
  },
  {
    value: 'waiting',
    label: 'Waiting',
    tone: 'neutral',
    next: ['doing', 'cancelled'],
    isOpen: true,
    step: 'Wait for an answer',
  },
  {
    value: 'done',
    label: 'Done',
    tone: 'success',
    next: ['open'],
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

export type TaskStatus = ChoiceIn<typeof TASK_STATUSES>;

export const TASK_KIND_OPTIONS = [
  { value: 'approve', label: 'Approval', tone: 'warning' },
  { value: 'check', label: 'Check', tone: 'primary' },
  { value: 'prepare', label: 'Preparation', tone: 'neutral' },
  { value: 'follow-up', label: 'Follow-up', tone: 'neutral' },
  { value: 'maintenance', label: 'Maintenance', tone: 'neutral' },
  { value: 'other', label: 'Something else', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type TaskKind = ChoiceIn<typeof TASK_KIND_OPTIONS>;

export const TASK_PRIORITY_OPTIONS = [
  { value: 'low', label: 'Low', tone: 'neutral' },
  { value: 'normal', label: 'Normal', tone: 'primary' },
  { value: 'high', label: 'High', tone: 'danger' },
] as const satisfies readonly KindChoice[];

export type TaskPriority = ChoiceIn<typeof TASK_PRIORITY_OPTIONS>;

export const TASK_ABOUT_KIND_OPTIONS = [
  { value: 'order', label: 'Order', tone: 'neutral' },
  { value: 'listing', label: 'Listing', tone: 'neutral' },
  { value: 'item', label: 'Item', tone: 'neutral' },
  { value: 'user', label: 'Person', tone: 'neutral' },
  { value: 'store', label: 'Store', tone: 'neutral' },
  { value: 'venue-event', label: 'Event', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type TaskAboutKind = ChoiceIn<typeof TASK_ABOUT_KIND_OPTIONS>;
