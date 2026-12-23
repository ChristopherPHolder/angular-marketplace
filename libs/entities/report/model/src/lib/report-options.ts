/** One of a few answers. The label is in English, for the `text` pipe. */
export interface ReportOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type ReportStatus = 'draft' | 'published' | 'archived';

/** In the order things usually go. */
export const REPORT_STATUSES: readonly ReportOption<ReportStatus>[] = [
  { value: 'draft', label: 'Draft', tone: 'neutral' },
  { value: 'published', label: 'Published', tone: 'success' },
  { value: 'archived', label: 'Archived', tone: 'neutral' },
];

export type ReportTopic = 'sales' | 'trust' | 'environment' | 'finance';

export const REPORT_TOPIC_OPTIONS: readonly ReportOption<ReportTopic>[] = [
  { value: 'sales', label: 'Sales', tone: 'primary' },
  { value: 'trust', label: 'Trust', tone: 'warning' },
  { value: 'environment', label: 'Environment', tone: 'success' },
  { value: 'finance', label: 'Finance', tone: 'neutral' },
];

export type ReportSchedule = 'once' | 'weekly' | 'monthly';

export const REPORT_SCHEDULE_OPTIONS: readonly ReportOption<ReportSchedule>[] =
  [
    { value: 'once', label: 'Once', tone: 'neutral' },
    { value: 'weekly', label: 'Every week', tone: 'neutral' },
    { value: 'monthly', label: 'Every month', tone: 'neutral' },
  ];

/** How to show an answer: `reportOption(REPORT_STATUSES, report.status)`. */
export function reportOption<Value extends string>(
  options: readonly ReportOption<Value>[],
  value: Value,
): ReportOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
