import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const CASE_STATUSES = [
  {
    value: 'new',
    label: 'New',
    tone: 'primary',
    next: ['open', 'solved'],
    isOpen: true,
    step: 'Match again',
  },
  {
    value: 'open',
    label: 'In progress',
    tone: 'warning',
    next: ['waiting', 'solved'],
    isOpen: true,
    step: 'Open again',
  },
  {
    value: 'waiting',
    label: 'Waiting for an answer',
    tone: 'neutral',
    next: ['open', 'solved'],
    isOpen: true,
    step: 'Wait for an answer',
  },
  {
    value: 'solved',
    label: 'Solved',
    tone: 'success',
    next: ['open', 'closed'],
    step: 'Mark as solved',
  },
  {
    value: 'closed',
    label: 'Closed',
    tone: 'neutral',
    next: [],
    step: 'Close',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type CaseStatus = ChoiceIn<typeof CASE_STATUSES>;

export const CASE_TOPIC_OPTIONS = [
  { value: 'account', label: 'Account', tone: 'neutral' },
  { value: 'order', label: 'Order', tone: 'neutral' },
  { value: 'payment', label: 'Payment', tone: 'neutral' },
  { value: 'listing', label: 'Listing', tone: 'neutral' },
  { value: 'other', label: 'Something else', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type CaseTopic = ChoiceIn<typeof CASE_TOPIC_OPTIONS>;

export const CASE_PRIORITY_OPTIONS = [
  { value: 'low', label: 'Low', tone: 'neutral' },
  { value: 'normal', label: 'Normal', tone: 'primary' },
  { value: 'urgent', label: 'Urgent', tone: 'danger' },
] as const satisfies readonly KindChoice[];

export type CasePriority = ChoiceIn<typeof CASE_PRIORITY_OPTIONS>;
