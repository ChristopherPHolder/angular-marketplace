import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { TillSource } from '@marketplace/entities/till/contract';
import {
  Till,
  TillDraft,
  canTillBecome,
  tillTitle,
  selectTills,
  tillProblem,
} from '@marketplace/entities/till/model';

import { TillRecord, makeTills } from './make-tills';

/** Tills that live in memory. What people change stays until the server stops. */
export function createDemoTillSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): TillSource {
  const demo = connection.market(market);

  const settle = (item: TillRecord): Till => ({
    ...item,
    storeName: demo.nameOf('store', item.storeId),
    userName: item.userId ? demo.nameOf('user', item.userId) : undefined,
  });
  const table = demo.table<Till>('till', tillTitle, (start, chance) =>
    makeTills(start, chance).map(settle),
  );

  return demoSource<Till, TillDraft, TillRecord>({
    label: 'till',
    table,
    select: selectTills,
    begin: (draft, id) => ({ status: 'closed', sales: 0, ...draft, id }),
    settle,

    canBecome: canTillBecome,
    problem: (after) => tillProblem(after),
  });
}
