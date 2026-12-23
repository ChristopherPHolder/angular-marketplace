import {
  StockItemLoader,
  StockItemRepository,
} from '@marketplace/entities/stock-item/data-access';
import {
  STOCK_ITEM_STATUSES,
  StockItem,
  stockItemTitle,
} from '@marketplace/entities/stock-item/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load stock, and what is worth knowing about each. */
export const stockItemData = recordData<StockItem>({
  loader: StockItemLoader,
  repository: StockItemRepository,
  label: 'Stock item',
  failed: 'We couldn’t load the stock',
  titleOf: stockItemTitle,
  sort: 'itemName',
  statuses: STOCK_ITEM_STATUSES,
  choices: { status: STOCK_ITEM_STATUSES },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'unitCost', label: 'Cost of one', kind: 'money' },
    { name: 'updatedAt', label: 'Updated', kind: 'date' },
  ],
});
