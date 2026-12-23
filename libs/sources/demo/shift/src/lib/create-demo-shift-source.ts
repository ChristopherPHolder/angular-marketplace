import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { ShiftSource } from '@marketplace/entities/shift/contract';
import {
  Shift,
  ShiftDraft,
  canShiftBecome,
  shiftTitle,
  selectShifts,
  shiftProblem,
} from '@marketplace/entities/shift/model';

import { ShiftRecord, makeShifts } from './make-shifts';

/** Shifts that live in memory. What people change stays until the server stops. */
export function createDemoShiftSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): ShiftSource {
  const demo = connection.market(market);

  const settle = (item: ShiftRecord): Shift => ({
    ...item,
    userName: item.userId ? demo.nameOf('user', item.userId) : undefined,
    storeName: item.storeId ? demo.nameOf('store', item.storeId) : undefined,
  });
  const table = demo.table<Shift>('shift', shiftTitle, (start, chance) =>
    makeShifts(start, chance).map(settle),
  );

  return demoSource<Shift, ShiftDraft, ShiftRecord>({
    label: 'shift',
    table,
    select: selectShifts,
    begin: (draft, id) => ({ status: 'open', ...draft, id }),
    settle,

    canBecome: canShiftBecome,
    problem: (after) => shiftProblem(after, table.all()),
  });
}
