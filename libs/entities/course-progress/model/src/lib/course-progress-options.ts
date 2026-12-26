import type { ChoiceIn, KindStatus } from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const COURSE_PROGRESS_STATUSES = [
  {
    value: 'started',
    label: 'Under way',
    tone: 'primary',
    next: ['finished', 'stopped'],
    isOpen: true,
  },
  {
    value: 'finished',
    label: 'Finished',
    tone: 'success',
    next: [],
    step: 'Finish',
  },
  { value: 'stopped', label: 'Put aside', tone: 'neutral', next: ['started'] },
] as const satisfies readonly KindStatus[];

export type CourseProgressStatus = ChoiceIn<typeof COURSE_PROGRESS_STATUSES>;
