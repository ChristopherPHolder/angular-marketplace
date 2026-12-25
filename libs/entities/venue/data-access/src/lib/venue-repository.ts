import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Venue,
  VenueDraft,
  VENUE_KIND,
} from '@marketplace/entities/venue/model';

/** The halls of the current market, from our own backend. */
@Service()
export class VenueRepository extends KindRepository<Venue, VenueDraft> {
  readonly kind = VENUE_KIND;
}
