import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Listing, ListingDraft } from '@marketplace/entities/listing/model';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';

/** Whether a price is a good one. */
@Service()
export class PricingStore extends KindStore<Listing, ListingDraft> {
  protected readonly domain = 'listing/pricing';
  protected readonly loader = inject(ListingLoader);
  protected readonly repository = inject(ListingRepository);
  protected override readonly hears = ['listing.price-dropped'];
}
