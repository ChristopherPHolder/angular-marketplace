import { ourWord } from '@marketplace/core/sources/util';
import {
  Lookbook,
  LookbookInput,
  fromOwnId,
  fromImage,
  toImage,
  toOwnId,
} from '@marketplace/sources/commerce-platform/connection';
import type {
  Collection,
  CollectionDraft,
} from '@marketplace/entities/collection/model';

/** What they call it. */
const STATUS_WORDS: Readonly<Record<Collection['status'], string>> = {
  draft: 'DRAFT',
  published: 'PUBLISHED',
  archived: 'ARCHIVED',
};
const KIND_WORDS: Readonly<Record<Collection['kind'], string>> = {
  editorial: 'EDITORIAL',
  automatic: 'AUTOMATIC',
  seasonal: 'SEASONAL',
};

/** Products somebody put together. As a collection of ours. */
export function toCollection(lookbook: Lookbook): Collection {
  return {
    id: fromOwnId(lookbook.id),
    status: ourWord(STATUS_WORDS, lookbook.status, 'draft'),
    name: lookbook.title,
    description: lookbook.description ?? undefined,
    cover: lookbook.image === null ? undefined : fromImage(lookbook.image),
    curator: lookbook.curator,
    kind: ourWord(KIND_WORDS, lookbook.source, 'editorial'),
    listingIds: lookbook.product_ids.map(fromOwnId),
    followers: lookbook.followers,
    featured: lookbook.featured,
    updatedAt: lookbook.updated_at,
  };
}

export function fromCollection(collection: CollectionDraft): LookbookInput {
  return {
    status: STATUS_WORDS[collection.status ?? 'draft'],
    title: collection.name,
    description: collection.description ?? null,
    image: collection.cover === undefined ? null : toImage(collection.cover),
    curator: collection.curator,
    source: KIND_WORDS[collection.kind],
    product_ids: collection.listingIds.map(toOwnId),
    featured: collection.featured,
  };
}
