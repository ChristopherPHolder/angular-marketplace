import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const ABUSE_REPORT_STATUSES = [
  {
    value: 'open',
    label: 'Open',
    tone: 'warning',
    next: ['investigating', 'dismissed'],
    isOpen: true,
    step: 'Open again',
  },
  {
    value: 'investigating',
    label: 'Being looked at',
    tone: 'primary',
    next: ['action-taken', 'dismissed'],
    isOpen: true,
    step: 'Look into it',
  },
  {
    value: 'action-taken',
    label: 'Acted on',
    tone: 'success',
    next: [],
    step: 'Take it down',
  },
  {
    value: 'dismissed',
    label: 'Nothing found',
    tone: 'neutral',
    next: ['open'],
    step: 'Dismiss',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type AbuseReportStatus = ChoiceIn<typeof ABUSE_REPORT_STATUSES>;

export const ABUSE_REPORT_SUBJECT_OPTIONS = [
  { value: 'listing', label: 'Listing', tone: 'neutral' },
  { value: 'person', label: 'Person', tone: 'neutral' },
  { value: 'message', label: 'Message', tone: 'neutral' },
  { value: 'review', label: 'Review', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type AbuseReportSubject = ChoiceIn<typeof ABUSE_REPORT_SUBJECT_OPTIONS>;

export const ABUSE_REPORT_REASON_OPTIONS = [
  { value: 'fraud', label: 'Fraud', tone: 'danger' },
  { value: 'prohibited', label: 'Not allowed here', tone: 'danger' },
  { value: 'wrong-information', label: 'Wrong information', tone: 'warning' },
  { value: 'offensive', label: 'Offensive', tone: 'warning' },
  { value: 'spam', label: 'Spam', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type AbuseReportReason = ChoiceIn<typeof ABUSE_REPORT_REASON_OPTIONS>;

export const ABUSE_REPORT_PRIORITY_OPTIONS = [
  { value: 'low', label: 'Low', tone: 'neutral' },
  { value: 'normal', label: 'Normal', tone: 'primary' },
  { value: 'high', label: 'High', tone: 'danger' },
] as const satisfies readonly KindChoice[];

export type AbuseReportPriority = ChoiceIn<
  typeof ABUSE_REPORT_PRIORITY_OPTIONS
>;
