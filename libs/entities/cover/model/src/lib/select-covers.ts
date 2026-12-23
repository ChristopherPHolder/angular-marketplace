import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Cover } from './cover';

/** From the start, unless asked otherwise. */
export const STANDARD_COVER_SORT = 'endsAt';

/** The words one is found by. */
export function coverWords(cover: Cover): string {
  return [cover.product, cover.userName, cover.listingName]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectCovers(
  covers: readonly Cover[],
  {
    text = '',
    sort = STANDARD_COVER_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Cover> {
  const { items, total } = searchWithin(
    covers,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: coverWords, values: (cover) => ({ ...cover }), pageSize },
  );
  return { items, total, page, pageSize };
}
