import { Effect } from 'effect';
import type { SearchSource } from '@marketplace/core/search/contract';
import type { SearchQuery } from '@marketplace/core/search/util';
import { Item, OpenMarket, familyOf } from '@marketplace/server/open-market';

const PAGE_SIZE = 24;
const LAST_PAGE = 500;

/** Asks the index of a market for one page. It answers with ids. */
export const findIn = Effect.fnUntraced(function* (
  index: SearchSource,
  { name, data }: OpenMarket,
  { text, filters, sort, page }: SearchQuery,
  facets: readonly string[] = [],
) {
  const { categoryId } = filters;
  return yield* index.search({
    text: text.slice(0, 200),
    filters: Array.isArray(categoryId)
      ? {
          ...filters,
          categoryId: familiesOf(yield* data.all('category'), categoryId),
        }
      : filters,
    sort,
    page: Math.min(page, LAST_PAGE),
    market: name,
    pageSize: PAGE_SIZE,
    facets,
  });
});

/** An index only compares. It doesn't know what is below a category. */
function familiesOf(
  categories: readonly Item[],
  ids: readonly string[],
): readonly string[] {
  return [...new Set(ids.flatMap((id) => [...familyOf(categories, id)]))];
}
