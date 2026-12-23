import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { StoragePlace } from './storage-place';

/** From the start, unless asked otherwise. */
export const STANDARD_STORAGE_PLACE_SORT = 'code';

/** The words one is found by. */
export function storagePlaceWords(storagePlace: StoragePlace): string {
  return [
    storagePlace.code,
    storagePlace.zone,
    storagePlace.storeName,
    storagePlace.note,
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectStoragePlaces(
  storagePlaces: readonly StoragePlace[],
  {
    text = '',
    sort = STANDARD_STORAGE_PLACE_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<StoragePlace> {
  const { items, total } = searchWithin(
    storagePlaces,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    {
      text: storagePlaceWords,
      values: (storagePlace) => ({ ...storagePlace }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
