import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { StockItem } from './stock-item';

/** From the start, unless asked otherwise. */
export const STANDARD_STOCK_ITEM_SORT = 'itemName';

/** The words one is found by. */
export function stockItemWords(stockItem: StockItem): string {
  return [
    stockItem.itemName,
    stockItem.itemNumber,
    stockItem.placeName,
    stockItem.storeName,
    stockItem.batch,
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectStockItems(
  stockItems: readonly StockItem[],
  {
    text = '',
    sort = STANDARD_STOCK_ITEM_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<StockItem> {
  const { items, total } = searchWithin(
    stockItems,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    {
      text: stockItemWords,
      values: (stockItem) => ({ ...stockItem }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
