import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { CatalogSource } from '@marketplace/entities/catalog/contract';
import {
  Catalog,
  CatalogDraft,
  canCatalogBecome,
  catalogTitle,
  selectCatalogs,
  catalogProblem,
} from '@marketplace/entities/catalog/model';

import { CatalogRecord, makeCatalogs } from './make-catalogs';

/** Catalogs that live in memory. What people change stays until the server stops. */
export function createDemoCatalogSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): CatalogSource {
  const demo = connection.market(market);

  const settle = (item: CatalogRecord): Catalog => ({
    ...item,
    companyName: item.companyId
      ? demo.nameOf('company', item.companyId)
      : undefined,
  });
  const table = demo.table<Catalog>('catalog', catalogTitle, (start, chance) =>
    makeCatalogs(start, chance).map(settle),
  );

  return demoSource<Catalog, CatalogDraft, CatalogRecord>({
    label: 'catalog',
    table,
    select: selectCatalogs,
    begin: (draft, id) => ({
      status: 'draft',
      updatedAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,
    touch: (item) => ({ ...item, updatedAt: demo.at(0) }),

    canBecome: canCatalogBecome,
    problem: (after) => catalogProblem(after),
  });
}
