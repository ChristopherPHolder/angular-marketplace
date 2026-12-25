import type { ChoiceIn, KindStatus } from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const QUESTION_STATUSES = [
  {
    value: 'open',
    label: 'Waiting for an answer',
    tone: 'warning',
    next: ['answered', 'hidden'],
    isOpen: true,
    step: 'Open again',
  },
  {
    value: 'answered',
    label: 'Answered',
    tone: 'success',
    next: ['hidden'],
    step: 'Mark as answered',
  },
  {
    value: 'hidden',
    label: 'Hidden',
    tone: 'neutral',
    next: ['open'],
    step: 'Hide',
  },
] as const satisfies readonly KindStatus[];

export type QuestionStatus = ChoiceIn<typeof QUESTION_STATUSES>;
