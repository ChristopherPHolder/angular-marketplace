import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Absence,
  ABSENCE_KIND,
  AbsenceDraft,
  absenceProblem,
} from '@marketplace/entities/absence/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { AbsenceRecord, makeAbsences } from './make-absences';

/** Absences that live in memory. What people change stays until the server stops. */
export function createDemoAbsenceSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Absence, AbsenceDraft> {
  const demo = connection.market(market);

  const settle = (item: AbsenceRecord): Absence => ({
    ...item,
    userName: demo.nameOf('user', item.userId),
    standInName: item.standInId
      ? demo.nameOf('user', item.standInId)
      : undefined,
  });
  const table = demo.tableOf(ABSENCE_KIND, makeAbsences, settle);

  return demoSource<Absence, AbsenceDraft, AbsenceRecord>({
    kind: ABSENCE_KIND,
    table,
    begin: (draft, id) => ({ status: 'asked', ...draft, id }),
    settle,
    problem: (after) => absenceProblem(after),
  });
}
