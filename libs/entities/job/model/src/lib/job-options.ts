import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const JOB_STATUSES = [
  {
    value: 'draft',
    label: 'Draft',
    tone: 'neutral',
    next: ['open'],
    isOpen: true,
    step: 'Back to draft',
  },
  {
    value: 'open',
    label: 'Open',
    tone: 'success',
    next: ['paused', 'filled', 'closed'],
    isOpen: true,
    step: 'Open again',
  },
  {
    value: 'paused',
    label: 'Paused',
    tone: 'warning',
    next: ['open', 'closed'],
    isOpen: true,
    step: 'Pause',
  },
  { value: 'filled', label: 'Filled', tone: 'primary', next: ['open'] },
  {
    value: 'closed',
    label: 'Closed',
    tone: 'neutral',
    next: ['open'],
    step: 'Close',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type JobStatus = ChoiceIn<typeof JOB_STATUSES>;

export const JOB_TEAM_OPTIONS = [
  { value: 'product', label: 'Product', tone: 'primary' },
  { value: 'care', label: 'Customer care', tone: 'success' },
  { value: 'logistics', label: 'Logistics', tone: 'warning' },
  { value: 'marketing', label: 'Marketing', tone: 'neutral' },
  { value: 'finance', label: 'Finance', tone: 'neutral' },
  { value: 'people', label: 'People', tone: 'neutral' },
  { value: 'stores', label: 'Stores', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type JobTeam = ChoiceIn<typeof JOB_TEAM_OPTIONS>;

export const JOB_KIND_OPTIONS = [
  { value: 'full-time', label: 'Full-time', tone: 'primary' },
  { value: 'part-time', label: 'Part-time', tone: 'neutral' },
  { value: 'temporary', label: 'For a while', tone: 'neutral' },
  { value: 'apprenticeship', label: 'Apprenticeship', tone: 'success' },
] as const satisfies readonly KindChoice[];

export type JobKind = ChoiceIn<typeof JOB_KIND_OPTIONS>;

export const JOB_WORKPLACE_OPTIONS = [
  { value: 'on-site', label: 'With us', tone: 'neutral' },
  { value: 'hybrid', label: 'With us and at home', tone: 'neutral' },
  { value: 'remote', label: 'From anywhere', tone: 'success' },
] as const satisfies readonly KindChoice[];

export type JobWorkplace = ChoiceIn<typeof JOB_WORKPLACE_OPTIONS>;

export const JOB_LEVEL_OPTIONS = [
  { value: 'starting', label: 'Just starting', tone: 'neutral' },
  { value: 'some', label: 'A few years', tone: 'neutral' },
  { value: 'senior', label: 'Many years', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type JobLevel = ChoiceIn<typeof JOB_LEVEL_OPTIONS>;

export const JOB_QUESTION_KIND_OPTIONS = [
  { value: 'text', label: 'A few words', tone: 'neutral' },
  { value: 'yes-no', label: 'Yes or no', tone: 'neutral' },
  { value: 'number', label: 'A number', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type JobQuestionKind = ChoiceIn<typeof JOB_QUESTION_KIND_OPTIONS>;
