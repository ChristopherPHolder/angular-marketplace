import {
  AbuseReportLoader,
  AbuseReportRepository,
} from '@marketplace/entities/abuse-report/data-access';
import {
  ABUSE_REPORT_PRIORITY_OPTIONS,
  ABUSE_REPORT_REASON_OPTIONS,
  ABUSE_REPORT_STATUSES,
  ABUSE_REPORT_SUBJECT_OPTIONS,
  AbuseReport,
  abuseReportTitle,
} from '@marketplace/entities/abuse-report/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load reports, and what is worth knowing about each. */
export const abuseReportData = recordData<AbuseReport>({
  loader: AbuseReportLoader,
  repository: AbuseReportRepository,
  label: 'Report',
  failed: 'We couldn’t load the reports',
  titleOf: abuseReportTitle,
  sort: '-reportedAt',
  statuses: ABUSE_REPORT_STATUSES,
  choices: {
    status: ABUSE_REPORT_STATUSES,
    subject: ABUSE_REPORT_SUBJECT_OPTIONS,
    reason: ABUSE_REPORT_REASON_OPTIONS,
    priority: ABUSE_REPORT_PRIORITY_OPTIONS,
  },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'reason', label: 'Reason', kind: 'choice' },
    { name: 'reportedAt', label: 'Reported', kind: 'date' },
  ],
});
