import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const REPORT_STATUSES = [
  {
    value: 'draft',
    label: 'Draft',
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
    next: [],
    step: 'Archive',
  },
] as const satisfies readonly KindStatus[];

export type ReportStatus = ChoiceIn<typeof REPORT_STATUSES>;

export const REPORT_TOPIC_OPTIONS = [
  { value: 'sales', label: 'Sales', tone: 'primary' },
  { value: 'trust', label: 'Trust', tone: 'warning' },
  { value: 'environment', label: 'Environment', tone: 'success' },
  { value: 'finance', label: 'Finance', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type ReportTopic = ChoiceIn<typeof REPORT_TOPIC_OPTIONS>;

export const REPORT_SCHEDULE_OPTIONS = [
  { value: 'once', label: 'Once', tone: 'neutral' },
  { value: 'weekly', label: 'Every week', tone: 'neutral' },
  { value: 'monthly', label: 'Every month', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type ReportSchedule = ChoiceIn<typeof REPORT_SCHEDULE_OPTIONS>;
