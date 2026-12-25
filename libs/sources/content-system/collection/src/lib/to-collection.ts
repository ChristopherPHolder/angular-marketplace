import { ourWord } from '@marketplace/core/sources/util';
import {
  Selection,
  SelectionInput,
  fromOwnId,
  fromLocalized,
  toLocalized,
  fromAddress,
  toAddress,
} from '@marketplace/sources/content-system/connection';
import type {
  Collection,
  CollectionDraft,
} from '@marketplace/entities/collection/model';

/** What they call it. */
const STATUS_WORDS: Readonly<Record<Collection['status'], string>> = {
  draft: 'draft',
  published: 'live',
  archived: 'archived',
};
const KIND_WORDS: Readonly<Record<Collection['kind'], string>> = {
  editorial: 'editorial',
  automatic: 'automatic',
  seasonal: 'seasonal',
};

/** Listings an editor picked. As a collection of ours. */
export function toCollection(selection: Selection): Collection {
  return {
    id: fromOwnId(selection.id),
    status: ourWord(STATUS_WORDS, selection.status, 'draft'),
    name: fromLocalized(selection.headline),
    description: selection.teaser ?? undefined,
    cover:
      selection.heroImage === null
        ? undefined
        : fromAddress(selection.heroImage),
    curator: selection.byline,
    kind: ourWord(KIND_WORDS, selection.contentType, 'editorial'),
    listingIds: selection.references,
    followers: selection.subscriberCount,
    featured: selection.pinned,
    updatedAt: selection.modifiedDate,
  };
}

export function fromCollection(collection: CollectionDraft): SelectionInput {
  return {
    status: STATUS_WORDS[collection.status ?? 'draft'],
    headline: toLocalized(collection.name),
    teaser: collection.description ?? null,
    heroImage:
      collection.cover === undefined ? null : toAddress(collection.cover),
    byline: collection.curator,
    contentType: KIND_WORDS[collection.kind],
    references: collection.listingIds,
    pinned: collection.featured,
  };
}
