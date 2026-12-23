import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { StockMovement } from './stock-movement';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_STOCK_MOVEMENT_SORT = '-movedAt';

/** The words one is found by. */
export function stockMovementWords(stockMovement: StockMovement): string {
  return [
    stockMovement.stockItemName,
    stockMovement.byName,
    stockMovement.reason,
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectStockMovements(
  stockMovements: readonly StockMovement[],
  {
    text = '',
    sort = STANDARD_STOCK_MOVEMENT_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<StockMovement> {
  const { items, total } = searchWithin(
    stockMovements,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    {
      text: stockMovementWords,
      values: (stockMovement) => ({ ...stockMovement }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
