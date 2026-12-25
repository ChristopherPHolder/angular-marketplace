import type { Collection } from './collection';

export function isInCollection(
  { listingIds }: Collection,
  listingId: string,
): boolean {
  return listingIds.includes(listingId);
}

/** The new list, to save. What was added last comes first. */
export function toggleInCollection(
  collection: Collection,
  listingId: string,
): readonly string[] {
  return isInCollection(collection, listingId)
    ? collection.listingIds.filter((id) => id !== listingId)
    : [listingId, ...collection.listingIds];
}
