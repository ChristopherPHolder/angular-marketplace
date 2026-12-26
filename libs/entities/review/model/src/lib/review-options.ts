import type { ChoiceIn, KindStatus } from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const REVIEW_STATUSES = [
  {
    value: 'pending',
    label: 'In review',
    tone: 'warning',
    next: ['published', 'rejected'],
    step: 'Read it again',
    isOpen: true,
  },
  {
    value: 'published',
    label: 'Published',
    tone: 'success',
    next: ['hidden', 'pending'],
    step: 'Publish',
  },
  {
    value: 'hidden',
    label: 'Hidden',
    tone: 'neutral',
    next: ['published'],
    step: 'Hide',
  },
  {
    value: 'rejected',
    label: 'Rejected',
    tone: 'danger',
    next: ['pending'],
    step: 'Reject',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type ReviewStatus = ChoiceIn<typeof REVIEW_STATUSES>;
