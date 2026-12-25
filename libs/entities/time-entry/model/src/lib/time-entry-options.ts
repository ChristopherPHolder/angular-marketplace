import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const TIME_ENTRY_STATUSES = [
  {
    value: 'running',
    label: 'Running',
    tone: 'primary',
    next: ['recorded'],
    isOpen: true,
    step: 'Start',
  },
  {
    value: 'recorded',
    label: 'To approve',
    tone: 'warning',
    next: ['approved', 'rejected'],
    isOpen: true,
  },
  {
    value: 'approved',
    label: 'Approved',
    tone: 'success',
    next: [],
    step: 'Approve',
  },
  {
    value: 'rejected',
    label: 'Sent back',
    tone: 'danger',
    next: ['recorded'],
    isOpen: true,
    step: 'Reject',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type TimeEntryStatus = ChoiceIn<typeof TIME_ENTRY_STATUSES>;

export const TIME_ENTRY_SOURCE_OPTIONS = [
  { value: 'clock', label: 'Time clock', tone: 'neutral' },
  { value: 'phone', label: 'Phone', tone: 'primary' },
  { value: 'hand', label: 'By hand', tone: 'warning' },
] as const satisfies readonly KindChoice[];

export type TimeEntrySource = ChoiceIn<typeof TIME_ENTRY_SOURCE_OPTIONS>;
