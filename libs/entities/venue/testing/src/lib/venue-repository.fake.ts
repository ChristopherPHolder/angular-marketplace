import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { VenueRepository } from '@marketplace/entities/venue/data-access';
import {
  Venue,
  VenueDraft,
  VENUE_KIND,
} from '@marketplace/entities/venue/model';
import { venueMother } from './venue.mother';

/** Keeps halls in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class VenueRepositoryFake extends KindRepositoryFake<Venue, VenueDraft> {
  readonly kind = VENUE_KIND;
  protected readonly mother = venueMother;
}

export function provideVenueRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    VenueRepositoryFake,
    { provide: VenueRepository, useExisting: VenueRepositoryFake },
  ]);
}
