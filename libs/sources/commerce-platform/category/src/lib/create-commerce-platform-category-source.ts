import { providerSource } from '@marketplace/core/sources/util';
import type { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Category,
  CATEGORY_KIND,
  CategoryDraft,
} from '@marketplace/entities/category/model';
import {
  CommercePlatformConnection,
  toOwnId,
} from '@marketplace/sources/commerce-platform/connection';
import { fromCategory, toCategory } from './to-category';

/** Categories from the shop system. */
export function createCommercePlatformCategorySource(
  market: MarketConfiguration,
  connection: CommercePlatformConnection,
): DataSource<Category, CategoryDraft> {
  return providerSource({
    kind: CATEGORY_KIND,
    account: connection.account(market),
    resource: 'collections',
    toOwnId,
    toOurs: toCategory,
    toTheirs: fromCategory,
  });
}
