import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { StoragePlaceSource } from '@marketplace/entities/storage-place/contract';
import {
  StoragePlace,
  StoragePlaceDraft,
  canStoragePlaceBecome,
  storagePlaceTitle,
  selectStoragePlaces,
  storagePlaceProblem,
} from '@marketplace/entities/storage-place/model';

import { StoragePlaceRecord, makeStoragePlaces } from './make-storage-places';

/** Storage places that live in memory. What people change stays until the server stops. */
export function createDemoStoragePlaceSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): StoragePlaceSource {
  const demo = connection.market(market);

  const settle = (item: StoragePlaceRecord): StoragePlace => ({
    ...item,
    storeName: item.storeId ? demo.nameOf('store', item.storeId) : undefined,
  });
  const table = demo.table<StoragePlace>(
    'storage-place',
    storagePlaceTitle,
    (start) => makeStoragePlaces(start).map(settle),
  );

  return demoSource<StoragePlace, StoragePlaceDraft, StoragePlaceRecord>({
    label: 'storage place',
    table,
    select: selectStoragePlaces,
    begin: (draft, id) => ({ status: 'open', used: 0, ...draft, id }),
    settle,

    canBecome: canStoragePlaceBecome,
    problem: (after) => storagePlaceProblem(after),
  });
}
