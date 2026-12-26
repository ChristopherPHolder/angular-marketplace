import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  STOCK_ITEM_KIND,
  StockItem,
  StockItemDraft,
  stockItemProblem,
} from '@marketplace/entities/stock-item/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { StockItemRecord, makeStockItems } from './make-stock-items';

/** Stock that live in memory. What people change stays until the server stops. */
export function createDemoStockItemSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<StockItem, StockItemDraft> {
  const demo = connection.market(market);
  const { items } = demo.world.company;
  const numberOf = (itemId: string) =>
    demo
      .opened<{ readonly id: string; readonly number: string }>('item')
      ?.get(itemId)?.number ??
    items.find(({ id }) => id === itemId)?.number ??
    itemId;
  const settle = (item: StockItemRecord): StockItem => ({
    ...item,
    itemName: demo.nameOf('item', item.itemId),
    placeName: demo.nameOf('storage-place', item.placeId),
    storeName: item.storeId ? demo.nameOf('store', item.storeId) : undefined,
    itemNumber: numberOf(item.itemId),
  });
  const table = demo.tableOf(STOCK_ITEM_KIND, makeStockItems, settle);

  return demoSource<StockItem, StockItemDraft, StockItemRecord>({
    kind: STOCK_ITEM_KIND,
    table,
    begin: (draft, id, now) => ({
      status: 'available',
      reserved: 0,
      onOrder: 0,
      updatedAt: now,
      ...draft,
      id,
    }),
    settle,
    touch: (item, now) => ({ ...item, updatedAt: now }),

    problem: (after) => stockItemProblem(after),
  });
}
