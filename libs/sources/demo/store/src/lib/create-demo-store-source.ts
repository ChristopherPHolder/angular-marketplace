import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { StoreSource } from '@marketplace/entities/store/contract';
import {
  Store,
  StoreDraft,
  canStoreBecome,
  storeTitle,
  selectStores,
  storeProblem,
} from '@marketplace/entities/store/model';

import { StoreRecord, makeStores } from './make-stores';

/** Stores that live in memory. What people change stays until the server stops. */
export function createDemoStoreSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): StoreSource {
  const demo = connection.market(market);

  const settle = (item: StoreRecord): Store => ({
    ...item,
    managerName: demo.nameOf('user', item.managerId),
    openedAt:
      item.openedAt ?? (item.status === 'open' ? demo.at(0) : undefined),
  });
  const table = demo.table<Store>('store', storeTitle, (start, chance) =>
    makeStores(start, chance).map(settle),
  );

  return demoSource<Store, StoreDraft, StoreRecord>({
    label: 'store',
    table,
    select: selectStores,
    begin: (draft, id) => ({ status: 'planned', ...draft, id }),
    settle,

    canBecome: canStoreBecome,
    problem: (after) => storeProblem(after),
  });
}
