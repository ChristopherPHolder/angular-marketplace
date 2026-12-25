import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  VenueEvent,
  VenueEventDraft,
} from '@marketplace/entities/venue-event/model';
import {
  VenueEventLoader,
  VenueEventRepository,
} from '@marketplace/entities/venue-event/data-access';
import { UserLoader } from '@marketplace/entities/user/data-access';

/** People who come without paying. */
@Service()
export class GuestListsStore extends KindStore<VenueEvent, VenueEventDraft> {
  protected readonly domain = 'venues/guest-lists';
  protected readonly loader = inject(VenueEventLoader);
  protected readonly repository = inject(VenueEventRepository);
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
