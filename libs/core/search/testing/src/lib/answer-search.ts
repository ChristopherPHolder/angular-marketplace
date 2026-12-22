import {
  SearchResult,
  fromSearchParams,
  searchWithin,
} from '@marketplace/core/search/util';

export interface SearchAnswerOptions {
  readonly pageSize?: number;
  readonly facets?: readonly string[];
}

/**
 * Answers a search request from a list, filters and pages included:
 * `api.onGet('search', answerSearch([{ title: 'Harbour loft', rent: 1200 }]))`.
 * The words are looked up in every text of an item.
 */
export function answerSearch<T extends object>(
  items: readonly T[],
  { pageSize = 24, facets }: SearchAnswerOptions = {},
): (request: {
  readonly params: Readonly<Record<string, unknown>>;
}) => SearchResult<T> {
  return ({ params }) =>
    searchWithin(items, fromSearchParams(params), {
      text: (item) =>
        Object.values(item)
          .filter((value) => typeof value === 'string')
          .join(' '),
      values: (item) => item as Record<string, unknown>,
      pageSize,
      facets,
    });
}

/** A result with these items, for whoever only shows one. */
export function createSearchResult<T>(
  items: readonly T[],
  changes: Partial<SearchResult<T>> = {},
): SearchResult<T> {
  return { items, total: items.length, pageSize: 24, facets: [], ...changes };
}
