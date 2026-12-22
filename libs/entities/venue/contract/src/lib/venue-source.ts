import type { DataSource } from '@marketplace/core/api/util';
import type { Venue, VenueDraft } from '@marketplace/entities/venue/model';

/**
 * Whoever keeps halls: a source on our server, or the repository in
 * the browser that asks it. Rejects with an `ApiError`: 404 for one that
 * doesn't exist, 405 for what it can't do, 409 for a change that isn't allowed now.
 */
export interface VenueSource extends DataSource<Venue, VenueDraft> {
  /**
   * What this system can't do, so the button isn't shown. Without it, everything works.
   * Only sources say so: they know the hall the way their system does.
   */
  readonly cannot?: readonly ('create' | 'change' | 'remove')[];
}
