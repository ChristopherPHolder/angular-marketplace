import type { DataSource } from '@marketplace/core/api/util';
import type {
  StoragePlace,
  StoragePlaceDraft,
} from '@marketplace/entities/storage-place/model';

/**
 * Whoever keeps storage places: a source on our server, or the repository in
 * the browser that asks it. Rejects with an `ApiError`: 404 for one that
 * doesn't exist, 405 for what it can't do, 409 for a change that isn't allowed now.
 */
export interface StoragePlaceSource
  extends DataSource<StoragePlace, StoragePlaceDraft> {
  /**
   * What this system can't do, so the button isn't shown. Without it, everything works.
   * Only sources say so: they know the storage place the way their system does.
   */
  readonly cannot?: readonly ('create' | 'change' | 'remove')[];
}
