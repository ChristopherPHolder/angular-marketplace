import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Report,
  REPORT_KIND,
  ReportDraft,
  reportProblem,
} from '@marketplace/entities/report/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { ReportRecord, makeReports } from './make-reports';

/** Reports that live in memory. What people change stays until the server stops. */
export function createDemoReportSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Report, ReportDraft> {
  const demo = connection.market(market);

  const settle = (item: ReportRecord): Report => ({
    ...item,
    ownerName: demo.nameOf('user', item.ownerId),
  });
  const table = demo.tableOf(REPORT_KIND, makeReports, settle);

  return demoSource<Report, ReportDraft, ReportRecord>({
    kind: REPORT_KIND,
    table,
    begin: (draft, id) => ({ status: 'draft', rows: 0, ...draft, id }),
    settle,
    problem: (after) => reportProblem(after),
  });
}
