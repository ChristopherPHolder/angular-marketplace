import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { StockItemSource } from '@marketplace/entities/stock-item/contract';
import {
  StockItem,
  StockItemDraft,
  canStockItemBecome,
  stockItemTitle,
  selectStockItems,
  stockItemProblem,
} from '@marketplace/entities/stock-item/model';

import { StockItemRecord, makeStockItems } from './make-stock-items';

/** Stock that live in memory. What people change stays until the server stops. */
export function createDemoStockItemSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): StockItemSource {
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
  const table = demo.table<StockItem>(
    'stock-item',
    stockItemTitle,
    (start, chance) => makeStockItems(start, chance).map(settle),
  );

  return demoSource<StockItem, StockItemDraft, StockItemRecord>({
    label: 'stock item',
    table,
    select: selectStockItems,
    begin: (draft, id) => ({
      status: 'available',
      reserved: 0,
      onOrder: 0,
      updatedAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,
    touch: (item) => ({ ...item, updatedAt: demo.at(0) }),

    canBecome: canStockItemBecome,
    problem: (after) => stockItemProblem(after),
  });
}
