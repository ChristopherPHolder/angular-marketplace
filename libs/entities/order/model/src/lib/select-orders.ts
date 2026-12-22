import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Order } from './order';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_ORDER_SORT = '-placedAt';

/** The words one is found by. */
export function orderWords(order: Order): string {
  return [
    order.number,
    order.buyerName,
    order.sellerName,
    ...order.lines.map((one) => one.listingName),
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectOrders(
  orders: readonly Order[],
  {
    text = '',
    sort = STANDARD_ORDER_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Order> {
  const { items, total } = searchWithin(
    orders,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: orderWords, values: (order) => ({ ...order }), pageSize },
  );
  return { items, total, page, pageSize };
}
