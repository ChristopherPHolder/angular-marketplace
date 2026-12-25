import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Listing, ListingDraft } from '@marketplace/entities/listing/model';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';
import { UserLoader } from '@marketplace/entities/user/data-access';

/** What people are looking for themselves. */
@Service()
export class WantedStore extends KindStore<Listing, ListingDraft> {
  protected readonly domain = 'search/wanted';
  protected readonly loader = inject(ListingLoader);
  protected readonly repository = inject(ListingRepository);
  protected override readonly tells = [
    {
      on: 'send',
      topic: 'wanted.posted',
      text: 'Somebody is looking for something you may have',
    },
  ] as const;
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
