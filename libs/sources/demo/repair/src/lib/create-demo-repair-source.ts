import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { RepairSource } from '@marketplace/entities/repair/contract';
import {
  Repair,
  RepairDraft,
  canRepairBecome,
  repairTitle,
  selectRepairs,
  repairProblem,
} from '@marketplace/entities/repair/model';

import { RepairRecord, makeRepairs } from './make-repairs';

/** Repairs that live in memory. What people change stays until the server stops. */
export function createDemoRepairSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): RepairSource {
  const demo = connection.market(market);

  const settle = (item: RepairRecord): Repair => ({
    ...item,
    userName: demo.nameOf('user', item.userId),
    itemName: item.itemId ? demo.nameOf('item', item.itemId) : undefined,
  });
  const table = demo.table<Repair>('repair', repairTitle, (start, chance) =>
    makeRepairs(start, chance).map(settle),
  );

  return demoSource<Repair, RepairDraft, RepairRecord>({
    label: 'repair',
    table,
    select: selectRepairs,
    begin: (draft, id) => ({
      status: 'received',
      minutesWorked: 0,
      receivedAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,

    canBecome: canRepairBecome,
    problem: (after) => repairProblem(after),
  });
}
