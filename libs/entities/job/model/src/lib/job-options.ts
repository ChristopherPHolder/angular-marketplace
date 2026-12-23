/** One of a few answers. The label is in English, for the `text` pipe. */
export interface JobOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type JobStatus = 'draft' | 'open' | 'paused' | 'filled' | 'closed';

/** In the order things usually go. */
export const JOB_STATUSES: readonly JobOption<JobStatus>[] = [
  { value: 'draft', label: 'Draft', tone: 'neutral' },
  { value: 'open', label: 'Open', tone: 'success' },
  { value: 'paused', label: 'Paused', tone: 'warning' },
  { value: 'filled', label: 'Filled', tone: 'primary' },
  { value: 'closed', label: 'Closed', tone: 'neutral' },
];

export type JobTeam =
  | 'product'
  | 'care'
  | 'logistics'
  | 'marketing'
  | 'finance'
  | 'people'
  | 'stores';

export const JOB_TEAM_OPTIONS: readonly JobOption<JobTeam>[] = [
  { value: 'product', label: 'Product', tone: 'primary' },
  { value: 'care', label: 'Customer care', tone: 'success' },
  { value: 'logistics', label: 'Logistics', tone: 'warning' },
  { value: 'marketing', label: 'Marketing', tone: 'neutral' },
  { value: 'finance', label: 'Finance', tone: 'neutral' },
  { value: 'people', label: 'People', tone: 'neutral' },
  { value: 'stores', label: 'Stores', tone: 'neutral' },
];

export type JobKind =
  | 'full-time'
  | 'part-time'
  | 'temporary'
  | 'apprenticeship';

export const JOB_KIND_OPTIONS: readonly JobOption<JobKind>[] = [
  { value: 'full-time', label: 'Full-time', tone: 'primary' },
  { value: 'part-time', label: 'Part-time', tone: 'neutral' },
  { value: 'temporary', label: 'For a while', tone: 'neutral' },
  { value: 'apprenticeship', label: 'Apprenticeship', tone: 'success' },
];

export type JobWorkplace = 'on-site' | 'hybrid' | 'remote';

export const JOB_WORKPLACE_OPTIONS: readonly JobOption<JobWorkplace>[] = [
  { value: 'on-site', label: 'With us', tone: 'neutral' },
  { value: 'hybrid', label: 'With us and at home', tone: 'neutral' },
  { value: 'remote', label: 'From anywhere', tone: 'success' },
];

export type JobLevel = 'starting' | 'some' | 'senior';

export const JOB_LEVEL_OPTIONS: readonly JobOption<JobLevel>[] = [
  { value: 'starting', label: 'Just starting', tone: 'neutral' },
  { value: 'some', label: 'A few years', tone: 'neutral' },
  { value: 'senior', label: 'Many years', tone: 'neutral' },
];

export type JobQuestionKind = 'text' | 'yes-no' | 'number';

export const JOB_QUESTION_KIND_OPTIONS: readonly JobOption<JobQuestionKind>[] =
  [
    { value: 'text', label: 'A few words', tone: 'neutral' },
    { value: 'yes-no', label: 'Yes or no', tone: 'neutral' },
    { value: 'number', label: 'A number', tone: 'neutral' },
  ];

/** How to show an answer: `jobOption(JOB_STATUSES, job.status)`. */
export function jobOption<Value extends string>(
  options: readonly JobOption<Value>[],
  value: Value,
): JobOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
