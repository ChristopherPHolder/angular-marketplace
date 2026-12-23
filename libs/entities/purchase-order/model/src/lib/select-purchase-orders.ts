import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { PurchaseOrder } from './purchase-order';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_PURCHASE_ORDER_SORT = '-createdAt';

/** The words one is found by. */
export function purchaseOrderWords(purchaseOrder: PurchaseOrder): string {
  return [
    purchaseOrder.number,
    purchaseOrder.supplierName,
    purchaseOrder.orderedByName,
    purchaseOrder.note,
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectPurchaseOrders(
  purchaseOrders: readonly PurchaseOrder[],
  {
    text = '',
    sort = STANDARD_PURCHASE_ORDER_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<PurchaseOrder> {
  const { items, total } = searchWithin(
    purchaseOrders,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    {
      text: purchaseOrderWords,
      values: (purchaseOrder) => ({ ...purchaseOrder }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
