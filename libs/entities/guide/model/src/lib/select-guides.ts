import type { ListRequest, Page } from '@marketplace/core/api/util';
import { searchWithin } from '@marketplace/core/search/util';
import type { Guide } from './guide';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_GUIDE_SORT = '-publishedAt';

/** The words one is found by. */
export function guideWords(guide: Guide): string {
  return [guide.title, guide.summary, guide.topic, guide.authorName]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, exact filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectGuides(
  guides: readonly Guide[],
  {
    text = '',
    sort = STANDARD_GUIDE_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Guide> {
  const { items, total } = searchWithin(
    guides,
    {
      text,
      sort,
      page,
      filters: Object.fromEntries(
        Object.entries(filters).map(([name, value]) => [name, [value]]),
      ),
    },
    { text: guideWords, values: (guide) => ({ ...guide }), pageSize },
  );
  return { items, total, page, pageSize };
}
