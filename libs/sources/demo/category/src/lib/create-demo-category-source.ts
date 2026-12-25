import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Category,
  CATEGORY_KIND,
  CategoryDraft,
} from '@marketplace/entities/category/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { CategoryRecord, makeCategories } from './make-categories';

/** Categories that live in memory. What people change stays until the server stops. */
export function createDemoCategorySource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Category, CategoryDraft> {
  const demo = connection.market(market);

  const settle = (item: CategoryRecord): Category => ({
    ...item,
    parentName: item.parentId
      ? demo.nameOf('category', item.parentId)
      : undefined,
    marketName: demo.nameOf('market', item.marketId),
  });
  const table = demo.tableOf(CATEGORY_KIND, makeCategories, settle);

  return demoSource<Category, CategoryDraft, CategoryRecord>({
    kind: CATEGORY_KIND,
    table,
    begin: (draft, id) => ({
      status: 'visible',
      marketId: 'demo:1',
      listings: 0,
      ...draft,
      id,
    }),
    settle,
  });
}
