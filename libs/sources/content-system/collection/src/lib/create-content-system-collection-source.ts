import { providerSource } from '@marketplace/core/sources/util';
import type { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Collection,
  COLLECTION_KIND,
  CollectionDraft,
} from '@marketplace/entities/collection/model';
import {
  ContentSystemConnection,
  toOwnId,
} from '@marketplace/sources/content-system/connection';
import { fromCollection, toCollection } from './to-collection';

/** Collections from the content system. */
export function createContentSystemCollectionSource(
  market: MarketConfiguration,
  connection: ContentSystemConnection,
): DataSource<Collection, CollectionDraft> {
  return providerSource({
    kind: COLLECTION_KIND,
    account: connection.account(market),
    resource: 'selections',
    toOwnId,
    toOurs: toCollection,
    toTheirs: fromCollection,
  });
}
