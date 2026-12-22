import type { Picture } from '@marketplace/core/media/util';
import type { HallPlan } from '@marketplace/toolkit/hall-plan';
import type { VenueKind, VenueStatus } from './venue-options';

/** One hall, whichever source it comes from. */
export interface Venue {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: VenueStatus;
  readonly name: string;
  readonly kind: VenueKind;
  readonly city: string;
  readonly addressId?: string;
  readonly addressName?: string;
  readonly picture?: Picture;
  readonly description?: string;
  readonly plan: HallPlan;
  readonly rooms: readonly string[];
  readonly access: readonly string[];
  readonly capacity: number;
  readonly updatedAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type VenueDraft = Omit<
  Venue,
  'id' | 'addressName' | 'capacity' | 'updatedAt' | 'status'
> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: VenueStatus;
};
