import type { Collection } from './collection';
import type { CollectionStatus } from './collection-options';

/** What to call one, in a list or a page title. */
export function collectionTitle(collection: Collection): string {
  return collection.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<CollectionStatus, readonly CollectionStatus[]>> = {
  draft: ['published'],
  published: ['archived'],
  archived: ['published'],
};

const OPEN: readonly CollectionStatus[] = ['draft'];

export function nextCollectionStatuses({
  status,
}: Pick<Collection, 'status'>): readonly CollectionStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canCollectionBecome(
  { status }: Pick<Collection, 'status'>,
  next: CollectionStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isCollectionOpen({
  status,
}: Pick<Collection, 'status'>): boolean {
  return OPEN.includes(status);
}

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
