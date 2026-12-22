import type { ListRequest, Page } from '@marketplace/core/api/util';
import { searchWithin } from '@marketplace/core/search/util';
import type { Review } from './review';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_REVIEW_SORT = '-writtenAt';

/** The words one is found by. */
export function reviewWords(review: Review): string {
  return [review.title, review.text, review.authorName, review.listingName]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, exact filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectReviews(
  reviews: readonly Review[],
  {
    text = '',
    sort = STANDARD_REVIEW_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Review> {
  const { items, total } = searchWithin(
    reviews,
    {
      text,
      sort,
      page,
      filters: Object.fromEntries(
        Object.entries(filters).map(([name, value]) => [name, [value]]),
      ),
    },
    { text: reviewWords, values: (review) => ({ ...review }), pageSize },
  );
  return { items, total, page, pageSize };
}
