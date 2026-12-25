import { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Catalog,
  CATALOG_KIND,
  CatalogDraft,
  catalogProblem,
} from '@marketplace/entities/catalog/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { CatalogRecord, makeCatalogs } from './make-catalogs';

/** Catalogs that live in memory. What people change stays until the server stops. */
export function createDemoCatalogSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Catalog, CatalogDraft> {
  const demo = connection.market(market);

  const settle = (item: CatalogRecord): Catalog => ({
    ...item,
    companyName: item.companyId
      ? demo.nameOf('company', item.companyId)
      : undefined,
  });
  const table = demo.tableOf(CATALOG_KIND, makeCatalogs, settle);

  return demoSource<Catalog, CatalogDraft, CatalogRecord>({
    kind: CATALOG_KIND,
    table,
    begin: (draft, id) => ({
      status: 'draft',
      updatedAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,
    touch: (item) => ({ ...item, updatedAt: demo.at(0) }),

    problem: (after) => catalogProblem(after),
  });
}
