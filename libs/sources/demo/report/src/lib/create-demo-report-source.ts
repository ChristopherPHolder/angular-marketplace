import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { ReportSource } from '@marketplace/entities/report/contract';
import {
  Report,
  ReportDraft,
  canReportBecome,
  reportTitle,
  selectReports,
  reportProblem,
} from '@marketplace/entities/report/model';

import { ReportRecord, makeReports } from './make-reports';

/** Reports that live in memory. What people change stays until the server stops. */
export function createDemoReportSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): ReportSource {
  const demo = connection.market(market);

  const settle = (item: ReportRecord): Report => ({
    ...item,
    ownerName: demo.nameOf('user', item.ownerId),
  });
  const table = demo.table<Report>('report', reportTitle, (start, chance) =>
    makeReports(start, chance).map(settle),
  );

  return demoSource<Report, ReportDraft, ReportRecord>({
    label: 'report',
    table,
    select: selectReports,
    begin: (draft, id) => ({ status: 'draft', rows: 0, ...draft, id }),
    settle,

    canBecome: canReportBecome,
    problem: (after) => reportProblem(after),
  });
}
