/** One of a few answers. The label is in English, for the `text` pipe. */
export interface AbuseReportOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type AbuseReportStatus =
  | 'open'
  | 'investigating'
  | 'action-taken'
  | 'dismissed';

/** In the order things usually go. */
export const ABUSE_REPORT_STATUSES: readonly AbuseReportOption<AbuseReportStatus>[] =
  [
    { value: 'open', label: 'Open', tone: 'warning' },
    { value: 'investigating', label: 'Being looked at', tone: 'primary' },
    { value: 'action-taken', label: 'Acted on', tone: 'success' },
    { value: 'dismissed', label: 'Nothing found', tone: 'neutral' },
  ];

export type AbuseReportSubject = 'listing' | 'person' | 'message' | 'review';

export const ABUSE_REPORT_SUBJECT_OPTIONS: readonly AbuseReportOption<AbuseReportSubject>[] =
  [
    { value: 'listing', label: 'Listing', tone: 'neutral' },
    { value: 'person', label: 'Person', tone: 'neutral' },
    { value: 'message', label: 'Message', tone: 'neutral' },
    { value: 'review', label: 'Review', tone: 'neutral' },
  ];

export type AbuseReportReason =
  | 'fraud'
  | 'prohibited'
  | 'wrong-information'
  | 'offensive'
  | 'spam';

export const ABUSE_REPORT_REASON_OPTIONS: readonly AbuseReportOption<AbuseReportReason>[] =
  [
    { value: 'fraud', label: 'Fraud', tone: 'danger' },
    { value: 'prohibited', label: 'Not allowed here', tone: 'danger' },
    { value: 'wrong-information', label: 'Wrong information', tone: 'warning' },
    { value: 'offensive', label: 'Offensive', tone: 'warning' },
    { value: 'spam', label: 'Spam', tone: 'neutral' },
  ];

export type AbuseReportPriority = 'low' | 'normal' | 'high';

export const ABUSE_REPORT_PRIORITY_OPTIONS: readonly AbuseReportOption<AbuseReportPriority>[] =
  [
    { value: 'low', label: 'Low', tone: 'neutral' },
    { value: 'normal', label: 'Normal', tone: 'primary' },
    { value: 'high', label: 'High', tone: 'danger' },
  ];

/** How to show an answer: `abuseReportOption(ABUSE_REPORT_STATUSES, abuseReport.status)`. */
export function abuseReportOption<Value extends string>(
  options: readonly AbuseReportOption<Value>[],
  value: Value,
): AbuseReportOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
