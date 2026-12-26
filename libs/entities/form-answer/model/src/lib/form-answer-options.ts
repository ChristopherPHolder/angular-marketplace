import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const FORM_ANSWER_STATUSES = [
  {
    value: 'new',
    label: 'New',
    tone: 'primary',
    next: ['read', 'done', 'spam'],
    isOpen: true,
    step: 'Match again',
  },
  {
    value: 'read',
    label: 'Read',
    tone: 'neutral',
    next: ['done', 'spam'],
    isOpen: true,
    step: 'Mark as read',
  },
  {
    value: 'done',
    label: 'Done',
    tone: 'success',
    next: ['read'],
    step: 'Mark as done',
  },
  { value: 'spam', label: 'Spam', tone: 'danger', next: ['read'] },
] as const satisfies readonly KindStatus[];

export type FormAnswerStatus = ChoiceIn<typeof FORM_ANSWER_STATUSES>;

export const FORM_ANSWER_PLACE_OPTIONS = [
  { value: 'page', label: 'On a page', tone: 'neutral' },
  { value: 'email', label: 'From an email', tone: 'neutral' },
  { value: 'store', label: 'In a store', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type FormAnswerPlace = ChoiceIn<typeof FORM_ANSWER_PLACE_OPTIONS>;
