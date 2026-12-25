import { readOnlySource } from '@marketplace/core/sources/util';
import type { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Category,
  CATEGORY_KIND,
  CategoryDraft,
} from '@marketplace/entities/category/model';
import {
  PartnerMarketplaceConnection,
  toOwnId,
} from '@marketplace/sources/partner-marketplace/connection';
import { toCategory } from './to-category';

/** Categories from the partner marketplace. */
export function createPartnerMarketplaceCategorySource(
  market: MarketConfiguration,
  connection: PartnerMarketplaceConnection,
): DataSource<Category, CategoryDraft> {
  return readOnlySource({
    kind: CATEGORY_KIND,
    account: connection.account(market),
    resource: 'departments',
    toOwnId,
    toOurs: toCategory,
  });
}
