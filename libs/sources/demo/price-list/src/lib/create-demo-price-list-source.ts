import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { PriceListSource } from '@marketplace/entities/price-list/contract';
import {
  PriceList,
  PriceListDraft,
  canPriceListBecome,
  priceListTitle,
  selectPriceLists,
  priceListProblem,
} from '@marketplace/entities/price-list/model';

import { PriceListRecord, makePriceLists } from './make-price-lists';

/** Price lists that live in memory. What people change stays until the server stops. */
export function createDemoPriceListSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): PriceListSource {
  const demo = connection.market(market);

  const settle = (item: PriceListRecord): PriceList => ({
    ...item,
    companyName: item.companyId
      ? demo.nameOf('company', item.companyId)
      : undefined,
  });
  const table = demo.table<PriceList>(
    'price-list',
    priceListTitle,
    (start, chance) => makePriceLists(start, chance).map(settle),
  );

  return demoSource<PriceList, PriceListDraft, PriceListRecord>({
    label: 'price list',
    table,
    select: selectPriceLists,
    begin: (draft, id) => ({ status: 'draft', ...draft, id }),
    settle,

    canBecome: canPriceListBecome,
    problem: (after) => priceListProblem(after),
  });
}
