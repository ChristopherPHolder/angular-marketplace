import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const COURSE_STATUSES = [
  {
    value: 'draft',
    label: 'Being written',
    tone: 'neutral',
    next: ['published', 'archived'],
    isOpen: true,
    step: 'Back to draft',
  },
  {
    value: 'published',
    label: 'Published',
    tone: 'success',
    next: ['archived'],
    step: 'Publish',
  },
  {
    value: 'archived',
    label: 'Archived',
    tone: 'neutral',
    next: ['published'],
    step: 'Archive',
  },
] as const satisfies readonly KindStatus[];

export type CourseStatus = ChoiceIn<typeof COURSE_STATUSES>;

export const COURSE_LEVEL_OPTIONS = [
  { value: 'starter', label: 'Starter', tone: 'success' },
  { value: 'advanced', label: 'Advanced', tone: 'warning' },
  { value: 'everyone', label: 'Everyone', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type CourseLevel = ChoiceIn<typeof COURSE_LEVEL_OPTIONS>;
