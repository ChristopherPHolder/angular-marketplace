import type { StockItem } from './stock-item';
import { STOCK_ITEM_STATUSES } from './stock-item-options';
import { moment, money, number, object, oneOf, text } from './readers';

const read = object<StockItem>(
  {
    id: text,
    status: oneOf(STOCK_ITEM_STATUSES),
    itemId: text,
    itemName: text,
    itemNumber: text,
    placeId: text,
    placeName: text,
    quantity: number,
    reserved: number,
    onOrder: number,
    reorderAt: number,
    reorderTo: number,
    unitCost: money,
    updatedAt: moment,
  },
  {
    storeId: text,
    storeName: text,
    batch: text,
    bestBefore: moment,
    countedAt: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readStockItem(value: unknown): StockItem | undefined {
  return read(value);
}
