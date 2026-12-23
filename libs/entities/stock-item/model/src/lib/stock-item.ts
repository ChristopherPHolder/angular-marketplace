import type { Money } from '@marketplace/toolkit/money';
import type { StockItemStatus } from './stock-item-options';

/** One stock item, whichever source it comes from. */
export interface StockItem {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: StockItemStatus;
  readonly itemId: string;
  readonly itemName: string;
  readonly itemNumber: string;
  readonly placeId: string;
  readonly placeName: string;
  readonly storeId?: string;
  readonly storeName?: string;
  readonly quantity: number;
  readonly reserved: number;
  readonly onOrder: number;
  readonly reorderAt: number;
  readonly reorderTo: number;
  readonly unitCost: Money;
  readonly batch?: string;
  readonly bestBefore?: string;
  readonly countedAt?: string;
  readonly updatedAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type StockItemDraft = Omit<
  StockItem,
  | 'id'
  | 'itemName'
  | 'itemNumber'
  | 'placeName'
  | 'storeName'
  | 'reserved'
  | 'onOrder'
  | 'countedAt'
  | 'updatedAt'
  | 'status'
> & {
  /** Without it, a new one starts as `available`. */
  readonly status?: StockItemStatus;
};
