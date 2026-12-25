import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const SHIFT_STATUSES = [
  {
    value: 'open',
    label: 'Nobody yet',
    tone: 'warning',
    next: ['planned', 'cancelled'],
    isOpen: true,
    step: 'Open again',
  },
  {
    value: 'planned',
    label: 'Planned',
    tone: 'primary',
    next: ['confirmed', 'offered', 'open', 'cancelled'],
    isOpen: true,
    step: 'Plan it',
  },
  {
    value: 'confirmed',
    label: 'Confirmed',
    tone: 'success',
    next: ['done', 'offered', 'cancelled'],
    isOpen: true,
    step: 'Confirm',
  },
  {
    value: 'offered',
    label: 'To swap',
    tone: 'warning',
    next: ['planned', 'confirmed', 'cancelled'],
    isOpen: true,
    step: 'Offer it',
  },
  {
    value: 'done',
    label: 'Done',
    tone: 'neutral',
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

export type ShiftStatus = ChoiceIn<typeof SHIFT_STATUSES>;

export const SHIFT_TEAM_OPTIONS = [
  { value: 'counter', label: 'Counter', tone: 'primary' },
  { value: 'entrance', label: 'Entrance', tone: 'success' },
  { value: 'stage', label: 'Stage', tone: 'warning' },
  { value: 'service', label: 'Food and drinks', tone: 'neutral' },
  { value: 'office', label: 'Office', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type ShiftTeam = ChoiceIn<typeof SHIFT_TEAM_OPTIONS>;
