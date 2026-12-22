import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Item } from './item';

/** From the start, unless asked otherwise. */
export const STANDARD_ITEM_SORT = 'name';

/** The words one is found by. */
export function itemWords(item: Item): string {
  return [item.name, item.number, item.barcode, item.brand, item.categoryName]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectItems(
  all: readonly Item[],
  {
    text = '',
    sort = STANDARD_ITEM_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Item> {
  const { items, total } = searchWithin(
    all,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: itemWords, values: (item) => ({ ...item }), pageSize },
  );
  return { items, total, page, pageSize };
}
