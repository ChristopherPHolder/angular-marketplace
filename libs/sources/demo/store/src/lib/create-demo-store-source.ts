import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Store,
  STORE_KIND,
  StoreDraft,
  storeProblem,
} from '@marketplace/entities/store/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { StoreRecord, makeStores } from './make-stores';

/** Stores that live in memory. What people change stays until the server stops. */
export function createDemoStoreSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Store, StoreDraft> {
  const demo = connection.market(market);

  const settle = (item: StoreRecord, now: string): Store => ({
    ...item,
    managerName: demo.nameOf('user', item.managerId),
    openedAt: item.openedAt ?? (item.status === 'open' ? now : undefined),
  });
  const table = demo.tableOf(STORE_KIND, makeStores, settle);

  return demoSource<Store, StoreDraft, StoreRecord>({
    kind: STORE_KIND,
    table,
    begin: (draft, id) => ({ status: 'planned', ...draft, id }),
    settle,
    problem: (after) => storeProblem(after),
  });
}
