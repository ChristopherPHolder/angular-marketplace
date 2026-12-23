import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { SupplierPrice } from './supplier-price';

/** From the start, unless asked otherwise. */
export const STANDARD_SUPPLIER_PRICE_SORT = 'itemName';

/** The words one is found by. */
export function supplierPriceWords(supplierPrice: SupplierPrice): string {
  return [
    supplierPrice.itemName,
    supplierPrice.supplierName,
    supplierPrice.supplierCode,
    supplierPrice.note,
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectSupplierPrices(
  supplierPrices: readonly SupplierPrice[],
  {
    text = '',
    sort = STANDARD_SUPPLIER_PRICE_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<SupplierPrice> {
  const { items, total } = searchWithin(
    supplierPrices,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    {
      text: supplierPriceWords,
      values: (supplierPrice) => ({ ...supplierPrice }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
