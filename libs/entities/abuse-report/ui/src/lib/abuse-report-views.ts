import { KindViews } from '@marketplace/core/kinds/util';
import {
  AbuseReport,
  ABUSE_REPORT_KIND,
} from '@marketplace/entities/abuse-report/model';
import { AbuseReportHighlight } from './abuse-report-highlight/abuse-report-highlight';

/** What only reports have, for the views and pages that all kinds share. */
export const ABUSE_REPORT_VIEWS: KindViews<AbuseReport> = {
  kind: ABUSE_REPORT_KIND,
  highlight: AbuseReportHighlight,
};
