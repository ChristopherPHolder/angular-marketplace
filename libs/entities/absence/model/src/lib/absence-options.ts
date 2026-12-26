import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const ABSENCE_STATUSES = [
  {
    value: 'asked',
    label: 'Asked for',
    tone: 'warning',
    next: ['approved', 'declined', 'withdrawn'],
    isOpen: true,
  },
  {
    value: 'approved',
    label: 'Approved',
    tone: 'success',
    next: ['withdrawn'],
    isOpen: true,
    step: 'Approve',
  },
  {
    value: 'declined',
    label: 'Declined',
    tone: 'danger',
    next: [],
    step: 'Decline',
    isFinal: true,
  },
  {
    value: 'withdrawn',
    label: 'Withdrawn',
    tone: 'neutral',
    next: [],
    step: 'Withdraw',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type AbsenceStatus = ChoiceIn<typeof ABSENCE_STATUSES>;

export const ABSENCE_KIND_OPTIONS = [
  { value: 'holiday', label: 'Holiday', tone: 'success' },
  { value: 'sick', label: 'Sick', tone: 'warning' },
  { value: 'training', label: 'Training', tone: 'primary' },
  { value: 'parental', label: 'Parental leave', tone: 'neutral' },
  { value: 'unpaid', label: 'Unpaid', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type AbsenceKind = ChoiceIn<typeof ABSENCE_KIND_OPTIONS>;
