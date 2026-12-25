import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { VenueEventRepository } from '@marketplace/entities/venue-event/data-access';
import {
  VenueEvent,
  VenueEventDraft,
  VENUE_EVENT_KIND,
} from '@marketplace/entities/venue-event/model';
import { venueEventMother } from './venue-event.mother';

/** Keeps events in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class VenueEventRepositoryFake extends KindRepositoryFake<
  VenueEvent,
  VenueEventDraft
> {
  readonly kind = VENUE_EVENT_KIND;
  protected readonly mother = venueEventMother;
}

export function provideVenueEventRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    VenueEventRepositoryFake,
    { provide: VenueEventRepository, useExisting: VenueEventRepositoryFake },
  ]);
}
