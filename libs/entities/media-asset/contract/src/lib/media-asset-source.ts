import type { DataSource } from '@marketplace/core/api/util';
import type {
  MediaAsset,
  MediaAssetDraft,
} from '@marketplace/entities/media-asset/model';

/**
 * Whoever keeps files: a source on our server, or the repository in
 * the browser that asks it. Rejects with an `ApiError`: 404 for one that
 * doesn't exist, 405 for what it can't do, 409 for a change that isn't allowed now.
 */
export interface MediaAssetSource
  extends DataSource<MediaAsset, MediaAssetDraft> {
  /**
   * What this system can't do, so the button isn't shown. Without it, everything works.
   * Only sources say so: they know the file the way their system does.
   */
  readonly cannot?: readonly ('create' | 'change' | 'remove')[];
}
