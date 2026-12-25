import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Comment } from './comment';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_COMMENT_SORT = '-writtenAt';

/** The words one is found by. */
export function commentWords(comment: Comment): string {
  return [comment.text, comment.authorName, comment.guideName]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectComments(
  comments: readonly Comment[],
  {
    text = '',
    sort = STANDARD_COMMENT_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Comment> {
  const { items, total } = searchWithin(
    comments,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: commentWords, values: (comment) => ({ ...comment }), pageSize },
  );
  return { items, total, page, pageSize };
}
