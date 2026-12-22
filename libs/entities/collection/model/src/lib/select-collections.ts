import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Collection } from './collection';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_COLLECTION_SORT = '-updatedAt';

/** The words one is found by. */
export function collectionWords(collection: Collection): string {
  return [collection.name, collection.description, collection.curator]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectCollections(
  collections: readonly Collection[],
  {
    text = '',
    sort = STANDARD_COLLECTION_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Collection> {
  const { items, total } = searchWithin(
    collections,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    {
      text: collectionWords,
      values: (collection) => ({ ...collection }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
