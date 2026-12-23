import {
  ReportCard,
  ReportHighlight,
  ReportInspector,
  ReportLabel,
  ReportRow,
  ReportTile,
  ReportWays,
} from '@marketplace/entities/report/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws reports. */
export const reportViews: RecordViews = {
  input: 'report',
  inputs: 'reports',
  ways: ReportWays,
  row: ReportRow,
  card: ReportCard,
  label: ReportLabel,
  inspector: ReportInspector,
  looks: [ReportLabel, ReportHighlight, ReportCard, ReportTile],
};
