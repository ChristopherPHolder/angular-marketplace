import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Listing, ListingDraft } from '@marketplace/entities/listing/model';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';

/** What shape it is in. */
@Service()
export class ConditionStore extends KindStore<Listing, ListingDraft> {
  protected readonly domain = 'listing/condition';
  protected readonly loader = inject(ListingLoader);
  protected readonly repository = inject(ListingRepository);
}
