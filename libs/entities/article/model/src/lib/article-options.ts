import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const ARTICLE_STATUSES = [
  {
    value: 'draft',
    label: 'Draft',
    tone: 'neutral',
    next: ['scheduled', 'published', 'archived'],
    isOpen: true,
    step: 'Back to draft',
  },
  {
    value: 'scheduled',
    label: 'Scheduled',
    tone: 'warning',
    next: ['draft', 'published'],
    isOpen: true,
    step: 'Schedule again',
  },
  {
    value: 'published',
    label: 'Online',
    tone: 'success',
    next: ['archived'],
    step: 'Publish',
  },
  {
    value: 'archived',
    label: 'Archived',
    tone: 'neutral',
    next: ['draft', 'published'],
    step: 'Archive',
  },
] as const satisfies readonly KindStatus[];

export type ArticleStatus = ChoiceIn<typeof ARTICLE_STATUSES>;

export const ARTICLE_KIND_OPTIONS = [
  { value: 'guide', label: 'Guide', tone: 'primary' },
  { value: 'news', label: 'News', tone: 'neutral' },
  { value: 'page', label: 'Page', tone: 'primary' },
  { value: 'help', label: 'Help', tone: 'neutral' },
  { value: 'story', label: 'Customer story', tone: 'success' },
  { value: 'feature', label: 'Feature', tone: 'neutral' },
  { value: 'press-release', label: 'Press release', tone: 'neutral' },
  { value: 'social', label: 'Social post', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type ArticleKind = ChoiceIn<typeof ARTICLE_KIND_OPTIONS>;

export const ARTICLE_STAGE_OPTIONS = [
  { value: 'writing', label: 'Being written', tone: 'neutral' },
  { value: 'review', label: 'Waiting for approval', tone: 'warning' },
  { value: 'approved', label: 'Approved', tone: 'success' },
] as const satisfies readonly KindChoice[];

export type ArticleStage = ChoiceIn<typeof ARTICLE_STAGE_OPTIONS>;
