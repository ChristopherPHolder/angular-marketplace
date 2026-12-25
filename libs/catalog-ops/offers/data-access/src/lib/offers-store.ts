import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Listing, ListingDraft } from '@marketplace/entities/listing/model';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';

/** What sellers offer for a product. */
@Service()
export class OffersStore extends KindStore<Listing, ListingDraft> {
  protected readonly domain = 'catalog-ops/offers';
  protected readonly loader = inject(ListingLoader);
  protected readonly repository = inject(ListingRepository);
  protected override readonly moves = ['paused', 'live'] as const;
}
