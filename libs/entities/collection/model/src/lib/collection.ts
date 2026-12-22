import type { Picture } from '@marketplace/core/media/util';
import type { CollectionKind, CollectionStatus } from './collection-options';

/** One collection, whichever source it comes from. */
export interface Collection {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: CollectionStatus;
  readonly name: string;
  readonly description?: string;
  readonly cover?: Picture;
  readonly curator: string;
  readonly kind: CollectionKind;
  readonly listingIds: readonly string[];
  readonly followers: number;
  readonly featured: boolean;
  readonly updatedAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type CollectionDraft = Omit<
  Collection,
  'id' | 'followers' | 'updatedAt' | 'status'
> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: CollectionStatus;
};
