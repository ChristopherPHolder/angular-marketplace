import {
  AbuseReportCard,
  AbuseReportHighlight,
  AbuseReportInspector,
  AbuseReportLabel,
  AbuseReportRow,
  AbuseReportTile,
  AbuseReportWays,
} from '@marketplace/entities/abuse-report/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws reports. */
export const abuseReportViews: RecordViews = {
  input: 'abuseReport',
  inputs: 'abuseReports',
  ways: AbuseReportWays,
  row: AbuseReportRow,
  card: AbuseReportCard,
  label: AbuseReportLabel,
  inspector: AbuseReportInspector,
  looks: [
    AbuseReportLabel,
    AbuseReportHighlight,
    AbuseReportCard,
    AbuseReportTile,
  ],
};
