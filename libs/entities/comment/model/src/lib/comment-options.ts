import type { ChoiceIn, KindStatus } from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const COMMENT_STATUSES = [
  {
    value: 'published',
    label: 'Published',
    tone: 'success',
    next: ['hidden'],
    step: 'Publish',
  },
  {
    value: 'hidden',
    label: 'Hidden',
    tone: 'neutral',
    next: ['published'],
    step: 'Hide',
  },
] as const satisfies readonly KindStatus[];

export type CommentStatus = ChoiceIn<typeof COMMENT_STATUSES>;
