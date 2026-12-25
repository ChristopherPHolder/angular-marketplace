import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Listing, ListingDraft } from '@marketplace/entities/listing/model';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';

/** Finding one thing by its number. */
@Service()
export class NumberSearchStore extends KindStore<Listing, ListingDraft> {
  protected readonly domain = 'search/number-search';
  protected readonly loader = inject(ListingLoader);
  protected readonly repository = inject(ListingRepository);
}
