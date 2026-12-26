import { KindViews } from '@marketplace/core/kinds/util';
import { Report, REPORT_KIND } from '@marketplace/entities/report/model';
import { ReportHighlight } from './report-highlight/report-highlight';

/** What only reports have, for the views and pages that all kinds share. */
export const REPORT_VIEWS: KindViews<Report> = {
  kind: REPORT_KIND,
  highlight: ReportHighlight,
};
