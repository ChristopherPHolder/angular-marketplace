import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Repair,
  REPAIR_KIND,
  RepairDraft,
  repairProblem,
} from '@marketplace/entities/repair/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { RepairRecord, makeRepairs } from './make-repairs';

/** Repairs that live in memory. What people change stays until the server stops. */
export function createDemoRepairSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Repair, RepairDraft> {
  const demo = connection.market(market);

  const settle = (item: RepairRecord): Repair => ({
    ...item,
    userName: demo.nameOf('user', item.userId),
    itemName: item.itemId ? demo.nameOf('item', item.itemId) : undefined,
  });
  const table = demo.tableOf(REPAIR_KIND, makeRepairs, settle);

  return demoSource<Repair, RepairDraft, RepairRecord>({
    kind: REPAIR_KIND,
    table,
    begin: (draft, id, now) => ({
      status: 'received',
      minutesWorked: 0,
      receivedAt: now,
      ...draft,
      id,
    }),
    settle,
    problem: (after) => repairProblem(after),
  });
}
