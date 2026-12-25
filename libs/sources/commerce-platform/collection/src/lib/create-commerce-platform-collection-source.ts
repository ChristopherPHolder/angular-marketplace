import { providerSource } from '@marketplace/core/sources/util';
import type { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Collection,
  COLLECTION_KIND,
  CollectionDraft,
} from '@marketplace/entities/collection/model';
import {
  CommercePlatformConnection,
  toOwnId,
} from '@marketplace/sources/commerce-platform/connection';
import { fromCollection, toCollection } from './to-collection';

/** Collections from the shop system. */
export function createCommercePlatformCollectionSource(
  market: MarketConfiguration,
  connection: CommercePlatformConnection,
): DataSource<Collection, CollectionDraft> {
  return providerSource({
    kind: COLLECTION_KIND,
    account: connection.account(market),
    resource: 'lookbooks',
    toOwnId,
    toOurs: toCollection,
    toTheirs: fromCollection,
  });
}
