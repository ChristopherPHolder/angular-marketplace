import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  PRICE_LIST_KIND,
  PriceList,
  PriceListDraft,
  priceListProblem,
} from '@marketplace/entities/price-list/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { PriceListRecord, makePriceLists } from './make-price-lists';

/** Price lists that live in memory. What people change stays until the server stops. */
export function createDemoPriceListSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<PriceList, PriceListDraft> {
  const demo = connection.market(market);

  const settle = (item: PriceListRecord): PriceList => ({
    ...item,
    companyName: item.companyId
      ? demo.nameOf('company', item.companyId)
      : undefined,
  });
  const table = demo.tableOf(PRICE_LIST_KIND, makePriceLists, settle);

  return demoSource<PriceList, PriceListDraft, PriceListRecord>({
    kind: PRICE_LIST_KIND,
    table,
    begin: (draft, id) => ({ status: 'draft', ...draft, id }),
    settle,
    problem: (after) => priceListProblem(after),
  });
}
