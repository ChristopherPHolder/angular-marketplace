import {
  ReportLoader,
  ReportRepository,
} from '@marketplace/entities/report/data-access';
import {
  REPORT_SCHEDULE_OPTIONS,
  REPORT_STATUSES,
  REPORT_TOPIC_OPTIONS,
  Report,
  reportTitle,
} from '@marketplace/entities/report/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load reports, and what is worth knowing about each. */
export const reportData = recordData<Report>({
  loader: ReportLoader,
  repository: ReportRepository,
  label: 'Report',
  failed: 'We couldn’t load the reports',
  titleOf: reportTitle,
  sort: 'title',
  statuses: REPORT_STATUSES,
  choices: {
    status: REPORT_STATUSES,
    topic: REPORT_TOPIC_OPTIONS,
    schedule: REPORT_SCHEDULE_OPTIONS,
  },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'topic', label: 'Topic', kind: 'choice' },
    { name: 'lastRunAt', label: 'Last made', kind: 'date' },
  ],
});
