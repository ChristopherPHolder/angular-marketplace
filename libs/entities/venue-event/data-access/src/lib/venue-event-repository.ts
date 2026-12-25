import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  VenueEvent,
  VenueEventDraft,
  VENUE_EVENT_KIND,
} from '@marketplace/entities/venue-event/model';

/** The events of the current market, from our own backend. */
@Service()
export class VenueEventRepository extends KindRepository<
  VenueEvent,
  VenueEventDraft
> {
  readonly kind = VENUE_EVENT_KIND;
}
