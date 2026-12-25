import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import {
  VenueEvent,
  VenueEventDraft,
} from '@marketplace/entities/venue-event/model';
import {
  VenueEventLoader,
  VenueEventRepository,
} from '@marketplace/entities/venue-event/data-access';

/** What happens when, and on which stage. */
@Service()
export class ProgramsStore extends KindStore<VenueEvent, VenueEventDraft> {
  protected readonly domain = 'venues/programs';
  protected readonly loader = inject(VenueEventLoader);
  protected readonly repository = inject(VenueEventRepository);
}
