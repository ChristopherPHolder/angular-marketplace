import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const GUIDE_STATUSES = [
  {
    value: 'draft',
    label: 'Draft',
    tone: 'neutral',
    next: ['published'],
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

export type GuideStatus = ChoiceIn<typeof GUIDE_STATUSES>;

export const GUIDE_KIND_OPTIONS = [
  { value: 'article', label: 'Article', tone: 'neutral' },
  { value: 'checklist', label: 'Checklist', tone: 'primary' },
  { value: 'video', label: 'Video', tone: 'neutral' },
  { value: 'event', label: 'Event', tone: 'success' },
] as const satisfies readonly KindChoice[];

export type GuideKind = ChoiceIn<typeof GUIDE_KIND_OPTIONS>;
