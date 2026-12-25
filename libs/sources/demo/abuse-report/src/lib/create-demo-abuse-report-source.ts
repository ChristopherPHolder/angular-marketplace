import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  ABUSE_REPORT_KIND,
  AbuseReport,
  AbuseReportDraft,
} from '@marketplace/entities/abuse-report/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { AbuseReportRecord, makeAbuseReports } from './make-abuse-reports';

/** Reports that live in memory. What people change stays until the server stops. */
export function createDemoAbuseReportSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<AbuseReport, AbuseReportDraft> {
  const demo = connection.market(market);

  const settle = (item: AbuseReportRecord): AbuseReport => ({
    ...item,
    listingName: item.listingId
      ? demo.nameOf('listing', item.listingId)
      : undefined,
    reportedUserName: item.reportedUserId
      ? demo.nameOf('user', item.reportedUserId)
      : undefined,
    reportedByName: demo.nameOf('user', item.reportedById),
    handledByName: item.handledById
      ? demo.nameOf('user', item.handledById)
      : undefined,
  });
  const table = demo.tableOf(ABUSE_REPORT_KIND, makeAbuseReports, settle);

  return demoSource<AbuseReport, AbuseReportDraft, AbuseReportRecord>({
    kind: ABUSE_REPORT_KIND,
    table,
    begin: (draft, id, now) => ({
      status: 'open',
      reportedAt: now,
      ...draft,
      id,
    }),
    settle,
  });
}
