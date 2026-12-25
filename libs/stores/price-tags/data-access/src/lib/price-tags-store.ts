import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Listing, ListingDraft } from '@marketplace/entities/listing/model';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';

/** Labels on the shelves. */
@Service()
export class PriceTagsStore extends KindStore<Listing, ListingDraft> {
  protected readonly domain = 'stores/price-tags';
  protected readonly loader = inject(ListingLoader);
  protected readonly repository = inject(ListingRepository);
}
