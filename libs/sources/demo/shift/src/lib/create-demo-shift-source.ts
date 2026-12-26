import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Shift,
  SHIFT_KIND,
  ShiftDraft,
  shiftProblem,
} from '@marketplace/entities/shift/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { ShiftRecord, makeShifts } from './make-shifts';

/** Shifts that live in memory. What people change stays until the server stops. */
export function createDemoShiftSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Shift, ShiftDraft> {
  const demo = connection.market(market);

  const settle = (item: ShiftRecord): Shift => ({
    ...item,
    userName: item.userId ? demo.nameOf('user', item.userId) : undefined,
    storeName: item.storeId ? demo.nameOf('store', item.storeId) : undefined,
  });
  const table = demo.tableOf(SHIFT_KIND, makeShifts, settle);

  return demoSource<Shift, ShiftDraft, ShiftRecord>({
    kind: SHIFT_KIND,
    table,
    begin: (draft, id) => ({ status: 'open', ...draft, id }),
    settle,
    problem: (after) => shiftProblem(after, table.all()),
  });
}
