import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { CategorySource } from '@marketplace/entities/category/contract';
import {
  Category,
  CategoryDraft,
  canCategoryBecome,
  categoryTitle,
  selectCategories,
} from '@marketplace/entities/category/model';

import { CategoryRecord, makeCategories } from './make-categories';

/** Categories that live in memory. What people change stays until the server stops. */
export function createDemoCategorySource(
  market: MarketConfiguration,
  connection: DemoConnection,
): CategorySource {
  const demo = connection.market(market);

  const settle = (item: CategoryRecord): Category => ({
    ...item,
    parentName: item.parentId
      ? demo.nameOf('category', item.parentId)
      : undefined,
    marketName: demo.nameOf('market', item.marketId),
  });
  const table = demo.table<Category>(
    'category',
    categoryTitle,
    (start, chance) => makeCategories(start, chance).map(settle),
  );

  return demoSource<Category, CategoryDraft, CategoryRecord>({
    label: 'category',
    table,
    select: selectCategories,
    begin: (draft, id) => ({
      status: 'visible',
      marketId: 'demo:1',
      listings: 0,
      ...draft,
      id,
    }),
    settle,

    canBecome: canCategoryBecome,
  });
}
