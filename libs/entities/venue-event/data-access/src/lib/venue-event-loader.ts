import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { VenueEvent } from '@marketplace/entities/venue-event/model';
import { VenueEventRepository } from './venue-event-repository';

/** Loads events for a page, and follows what is asked for. */
@Service()
export class VenueEventLoader extends KindLoader<VenueEvent> {
  protected readonly repository = inject(VenueEventRepository);
}
