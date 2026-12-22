import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { AbuseReportSource } from '@marketplace/entities/abuse-report/contract';
import {
  AbuseReport,
  AbuseReportDraft,
  canAbuseReportBecome,
  abuseReportTitle,
  selectAbuseReports,
} from '@marketplace/entities/abuse-report/model';

import { AbuseReportRecord, makeAbuseReports } from './make-abuse-reports';

/** Reports that live in memory. What people change stays until the server stops. */
export function createDemoAbuseReportSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): AbuseReportSource {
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
  const table = demo.table<AbuseReport>(
    'abuse-report',
    abuseReportTitle,
    (start, chance) => makeAbuseReports(start, chance).map(settle),
  );

  return demoSource<AbuseReport, AbuseReportDraft, AbuseReportRecord>({
    label: 'report',
    table,
    select: selectAbuseReports,
    begin: (draft, id) => ({
      status: 'open',
      reportedAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,

    canBecome: canAbuseReportBecome,
  });
}
