import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  SUPPLIER_PRICE_KIND,
  SupplierPrice,
  SupplierPriceDraft,
  supplierPriceProblem,
} from '@marketplace/entities/supplier-price/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import {
  SupplierPriceRecord,
  makeSupplierPrices,
} from './make-supplier-prices';

/** Supplier prices that live in memory. What people change stays until the server stops. */
export function createDemoSupplierPriceSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<SupplierPrice, SupplierPriceDraft> {
  const demo = connection.market(market);

  const settle = (item: SupplierPriceRecord): SupplierPrice => ({
    ...item,
    supplierName: demo.nameOf('supplier', item.supplierId),
    itemName: demo.nameOf('item', item.itemId),
  });
  const table = demo.tableOf(SUPPLIER_PRICE_KIND, makeSupplierPrices, settle);

  return demoSource<SupplierPrice, SupplierPriceDraft, SupplierPriceRecord>({
    kind: SUPPLIER_PRICE_KIND,
    table,
    begin: (draft, id, now) => ({
      status: 'asked',
      updatedAt: now,
      ...draft,
      id,
    }),
    settle,
    touch: (item, now) => ({ ...item, updatedAt: now }),

    problem: (after) => supplierPriceProblem(after),
  });
}
