import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Collection,
  COLLECTION_KIND,
  CollectionDraft,
} from '@marketplace/entities/collection/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { makeCollections } from './make-collections';

/** Collections that live in memory. What people change stays until the server stops. */
export function createDemoCollectionSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Collection, CollectionDraft> {
  const demo = connection.market(market);

  const settle = (item: Collection): Collection => item;
  const table = demo.tableOf(COLLECTION_KIND, makeCollections, settle);

  return demoSource<Collection, CollectionDraft, Collection>({
    kind: COLLECTION_KIND,
    table,
    begin: (draft, id, now) => ({
      status: 'draft',
      followers: 0,
      updatedAt: now,
      ...draft,
      id,
    }),
    settle,
    touch: (item, now) => ({ ...item, updatedAt: now }),
  });
}
