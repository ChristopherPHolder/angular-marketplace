import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Venue } from '@marketplace/entities/venue/model';
import { VenueRepository } from './venue-repository';

/** Loads halls for a page, and follows what is asked for. */
@Service()
export class VenueLoader extends KindLoader<Venue> {
  protected readonly repository = inject(VenueRepository);
}
