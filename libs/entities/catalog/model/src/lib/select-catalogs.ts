import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Catalog } from './catalog';

/** From the start, unless asked otherwise. */
export const STANDARD_CATALOG_SORT = 'name';

/** The words one is found by. */
export function catalogWords(catalog: Catalog): string {
  return [catalog.name, catalog.summary, catalog.companyName]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectCatalogs(
  catalogs: readonly Catalog[],
  {
    text = '',
    sort = STANDARD_CATALOG_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Catalog> {
  const { items, total } = searchWithin(
    catalogs,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: catalogWords, values: (catalog) => ({ ...catalog }), pageSize },
  );
  return { items, total, page, pageSize };
}
