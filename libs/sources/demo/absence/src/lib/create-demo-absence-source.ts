import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { AbsenceSource } from '@marketplace/entities/absence/contract';
import {
  Absence,
  AbsenceDraft,
  canAbsenceBecome,
  absenceTitle,
  selectAbsences,
  absenceProblem,
} from '@marketplace/entities/absence/model';

import { AbsenceRecord, makeAbsences } from './make-absences';

/** Absences that live in memory. What people change stays until the server stops. */
export function createDemoAbsenceSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): AbsenceSource {
  const demo = connection.market(market);

  const settle = (item: AbsenceRecord): Absence => ({
    ...item,
    userName: demo.nameOf('user', item.userId),
    standInName: item.standInId
      ? demo.nameOf('user', item.standInId)
      : undefined,
  });
  const table = demo.table<Absence>('absence', absenceTitle, (start, chance) =>
    makeAbsences(start, chance).map(settle),
  );

  return demoSource<Absence, AbsenceDraft, AbsenceRecord>({
    label: 'absence',
    table,
    select: selectAbsences,
    begin: (draft, id) => ({ status: 'asked', ...draft, id }),
    settle,

    canBecome: canAbsenceBecome,
    problem: (after) => absenceProblem(after),
  });
}
