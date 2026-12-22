import type {
  AbuseReportPriority,
  AbuseReportReason,
  AbuseReportStatus,
  AbuseReportSubject,
} from './abuse-report-options';

/** One report, whichever source it comes from. */
export interface AbuseReport {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: AbuseReportStatus;
  readonly subjectText: string;
  readonly subject: AbuseReportSubject;
  readonly listingId?: string;
  readonly listingName?: string;
  readonly reportedUserId?: string;
  readonly reportedUserName?: string;
  readonly reason: AbuseReportReason;
  readonly description: string;
  readonly reportedById: string;
  readonly reportedByName: string;
  readonly priority: AbuseReportPriority;
  readonly handledById?: string;
  readonly handledByName?: string;
  readonly decision?: string;
  readonly reportedAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type AbuseReportDraft = Omit<
  AbuseReport,
  | 'id'
  | 'listingName'
  | 'reportedUserName'
  | 'reportedByName'
  | 'handledByName'
  | 'reportedAt'
  | 'status'
> & {
  /** Without it, a new one starts as `open`. */
  readonly status?: AbuseReportStatus;
};
