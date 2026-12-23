import type { DataSource } from '@marketplace/core/api/util';
import type {
  DeliveryArea,
  DeliveryAreaDraft,
} from '@marketplace/entities/delivery-area/model';

/**
 * Whoever keeps delivery areas: a source on our server, or the repository in
 * the browser that asks it. Rejects with an `ApiError`: 404 for one that
 * doesn't exist, 405 for what it can't do, 409 for a change that isn't allowed now.
 */
export interface DeliveryAreaSource
  extends DataSource<DeliveryArea, DeliveryAreaDraft> {
  /**
   * What this system can't do, so the button isn't shown. Without it, everything works.
   * Only sources say so: they know the delivery area the way their system does.
   */
  readonly cannot?: readonly ('create' | 'change' | 'remove')[];
}
