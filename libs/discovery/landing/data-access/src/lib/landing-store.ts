import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Listing, ListingDraft } from '@marketplace/entities/listing/model';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';
import { CollectionLoader } from '@marketplace/entities/collection/data-access';

/** What people see first in a market. */
@Service()
export class LandingStore extends KindStore<Listing, ListingDraft> {
  protected readonly domain = 'discovery/landing';
  protected readonly loader = inject(ListingLoader);
  protected readonly repository = inject(ListingRepository);
  readonly collections = moreOf(CollectionLoader);
  readonly collection = oneOf(CollectionLoader);
}
