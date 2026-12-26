import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  STORAGE_PLACE_KIND,
  StoragePlace,
  StoragePlaceDraft,
  storagePlaceProblem,
} from '@marketplace/entities/storage-place/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { StoragePlaceRecord, makeStoragePlaces } from './make-storage-places';

/** Storage places that live in memory. What people change stays until the server stops. */
export function createDemoStoragePlaceSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<StoragePlace, StoragePlaceDraft> {
  const demo = connection.market(market);

  const settle = (item: StoragePlaceRecord): StoragePlace => ({
    ...item,
    storeName: item.storeId ? demo.nameOf('store', item.storeId) : undefined,
  });
  const table = demo.tableOf(STORAGE_PLACE_KIND, makeStoragePlaces, settle);

  return demoSource<StoragePlace, StoragePlaceDraft, StoragePlaceRecord>({
    kind: STORAGE_PLACE_KIND,
    table,
    begin: (draft, id) => ({ status: 'open', used: 0, ...draft, id }),
    settle,
    problem: (after) => storagePlaceProblem(after),
  });
}
