import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { LiveShow } from './live-show';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_LIVE_SHOW_SORT = '-startsAt';

/** The words one is found by. */
export function liveShowWords(liveShow: LiveShow): string {
  return [liveShow.title, liveShow.description, liveShow.userName]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectLiveShows(
  liveShows: readonly LiveShow[],
  {
    text = '',
    sort = STANDARD_LIVE_SHOW_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<LiveShow> {
  const { items, total } = searchWithin(
    liveShows,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: liveShowWords, values: (liveShow) => ({ ...liveShow }), pageSize },
  );
  return { items, total, page, pageSize };
}
