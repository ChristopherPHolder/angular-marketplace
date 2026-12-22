import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Season } from './season';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_SEASON_SORT = '-startsAt';

/** The words one is found by. */
export function seasonWords(season: Season): string {
  return [season.name, season.description, season.venueName]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectSeasons(
  seasons: readonly Season[],
  {
    text = '',
    sort = STANDARD_SEASON_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Season> {
  const { items, total } = searchWithin(
    seasons,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: seasonWords, values: (season) => ({ ...season }), pageSize },
  );
  return { items, total, page, pageSize };
}
