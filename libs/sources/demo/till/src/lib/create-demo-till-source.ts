import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Till,
  TILL_KIND,
  TillDraft,
  tillProblem,
} from '@marketplace/entities/till/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { TillRecord, makeTills } from './make-tills';

/** Tills that live in memory. What people change stays until the server stops. */
export function createDemoTillSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Till, TillDraft> {
  const demo = connection.market(market);

  const settle = (item: TillRecord): Till => ({
    ...item,
    storeName: demo.nameOf('store', item.storeId),
    userName: item.userId ? demo.nameOf('user', item.userId) : undefined,
  });
  const table = demo.tableOf(TILL_KIND, makeTills, settle);

  return demoSource<Till, TillDraft, TillRecord>({
    kind: TILL_KIND,
    table,
    begin: (draft, id) => ({ status: 'closed', sales: 0, ...draft, id }),
    settle,
    problem: (after) => tillProblem(after),
  });
}
