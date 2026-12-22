import type { Money } from '@marketplace/toolkit/money';
import type { Picture } from '@marketplace/core/media/util';
import type {
  PlaceHoldReason,
  VenueEventKind,
  VenueEventStatus,
} from './venue-event-options';

export interface PriceZone {
  readonly id: string;
  readonly name: string;
  readonly color: string;
  readonly price: Money;
  readonly reduced?: Money;
  readonly places: readonly string[];
  readonly includes?: string;
}

export interface PlaceHold {
  readonly id: string;
  readonly name: string;
  readonly reason: PlaceHoldReason;
  readonly places: readonly string[];
  readonly until?: string;
  readonly note?: string;
}

export interface RoomLeft {
  readonly partId: string;
  readonly places: number;
}

/** One event, whichever source it comes from. */
export interface VenueEvent {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: VenueEventStatus;
  readonly title: string;
  readonly subtitle?: string;
  readonly kind: VenueEventKind;
  readonly venueId: string;
  readonly venueName: string;
  readonly managerId?: string;
  readonly managerName?: string;
  readonly picture?: Picture;
  readonly description?: string;
  readonly doorsAt?: string;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly fromAge?: number;
  readonly ticketsEach: number;
  readonly resaleLimit: number;
  readonly zones: readonly PriceZone[];
  readonly holds?: readonly PlaceHold[];
  readonly unavailable: readonly string[];
  readonly left: readonly RoomLeft[];
  readonly capacity: number;
  readonly sold: number;
  readonly inside?: number;
  readonly revenue?: Money;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type VenueEventDraft = Omit<
  VenueEvent,
  | 'id'
  | 'venueName'
  | 'managerName'
  | 'unavailable'
  | 'left'
  | 'capacity'
  | 'sold'
  | 'inside'
  | 'revenue'
  | 'status'
> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: VenueEventStatus;
};
