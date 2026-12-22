import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Segment } from './segment';

/** From the start, unless asked otherwise. */
export const STANDARD_SEGMENT_SORT = 'name';

/** The words one is found by. */
export function segmentWords(segment: Segment): string {
  return [segment.name, segment.description, segment.ownerName]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectSegments(
  segments: readonly Segment[],
  {
    text = '',
    sort = STANDARD_SEGMENT_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Segment> {
  const { items, total } = searchWithin(
    segments,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: segmentWords, values: (segment) => ({ ...segment }), pageSize },
  );
  return { items, total, page, pageSize };
}
