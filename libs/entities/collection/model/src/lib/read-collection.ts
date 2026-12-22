import type { Collection } from './collection';
import {
  COLLECTION_KIND_OPTIONS,
  COLLECTION_STATUSES,
} from './collection-options';
import {
  flag,
  listOf,
  moment,
  number,
  object,
  oneOf,
  picture,
  text,
} from './readers';

const read = object<Collection>(
  {
    id: text,
    status: oneOf(COLLECTION_STATUSES),
    name: text,
    curator: text,
    kind: oneOf(COLLECTION_KIND_OPTIONS),
    listingIds: listOf(text),
    followers: number,
    featured: flag,
    updatedAt: moment,
  },
  {
    description: text,
    cover: picture,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readCollection(value: unknown): Collection | undefined {
  return read(value);
}
