import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { CollectionSource } from '@marketplace/entities/collection/contract';
import {
  Collection,
  CollectionDraft,
  canCollectionBecome,
  collectionTitle,
  selectCollections,
} from '@marketplace/entities/collection/model';

import { makeCollections } from './make-collections';

/** Collections that live in memory. What people change stays until the server stops. */
export function createDemoCollectionSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): CollectionSource {
  const demo = connection.market(market);

  const settle = (item: Collection): Collection => item;
  const table = demo.table<Collection>(
    'collection',
    collectionTitle,
    (start, chance) => makeCollections(start, chance).map(settle),
  );

  return demoSource<Collection, CollectionDraft, Collection>({
    label: 'collection',
    table,
    select: selectCollections,
    begin: (draft, id) => ({
      status: 'draft',
      followers: 0,
      updatedAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,
    touch: (item) => ({ ...item, updatedAt: demo.at(0) }),

    canBecome: canCollectionBecome,
  });
}
