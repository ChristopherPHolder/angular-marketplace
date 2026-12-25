import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Guide } from './guide';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_GUIDE_SORT = '-publishedAt';

/** The words one is found by. */
export function guideWords(guide: Guide): string {
  return [
    guide.title,
    guide.summary,
    guide.topic,
    ...(guide.tags ?? []),
    guide.authorName,
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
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
      filters: askedFilters(filters),
    },
    {
      text: guideWords,
      values: (guide) => ({
        ...guide,
        topic: [guide.topic, ...(guide.moreTopics ?? [])],
      }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
