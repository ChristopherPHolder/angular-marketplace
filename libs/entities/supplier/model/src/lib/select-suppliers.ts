import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Supplier } from './supplier';

/** From the start, unless asked otherwise. */
export const STANDARD_SUPPLIER_SORT = 'name';

/** The words one is found by. */
export function supplierWords(supplier: Supplier): string {
  return [
    supplier.name,
    supplier.number,
    supplier.contactName,
    supplier.city,
    ...supplier.goods,
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectSuppliers(
  suppliers: readonly Supplier[],
  {
    text = '',
    sort = STANDARD_SUPPLIER_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Supplier> {
  const { items, total } = searchWithin(
    suppliers,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: supplierWords, values: (supplier) => ({ ...supplier }), pageSize },
  );
  return { items, total, page, pageSize };
}
