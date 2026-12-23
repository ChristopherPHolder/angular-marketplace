import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { SupplierPriceSource } from '@marketplace/entities/supplier-price/contract';
import {
  SupplierPrice,
  SupplierPriceDraft,
  canSupplierPriceBecome,
  supplierPriceTitle,
  selectSupplierPrices,
  supplierPriceProblem,
} from '@marketplace/entities/supplier-price/model';

import {
  SupplierPriceRecord,
  makeSupplierPrices,
} from './make-supplier-prices';

/** Supplier prices that live in memory. What people change stays until the server stops. */
export function createDemoSupplierPriceSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): SupplierPriceSource {
  const demo = connection.market(market);

  const settle = (item: SupplierPriceRecord): SupplierPrice => ({
    ...item,
    supplierName: demo.nameOf('supplier', item.supplierId),
    itemName: demo.nameOf('item', item.itemId),
  });
  const table = demo.table<SupplierPrice>(
    'supplier-price',
    supplierPriceTitle,
    (start, chance) => makeSupplierPrices(start, chance).map(settle),
  );

  return demoSource<SupplierPrice, SupplierPriceDraft, SupplierPriceRecord>({
    label: 'supplier price',
    table,
    select: selectSupplierPrices,
    begin: (draft, id) => ({
      status: 'asked',
      updatedAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,
    touch: (item) => ({ ...item, updatedAt: demo.at(0) }),

    canBecome: canSupplierPriceBecome,
    problem: (after) => supplierPriceProblem(after),
  });
}
