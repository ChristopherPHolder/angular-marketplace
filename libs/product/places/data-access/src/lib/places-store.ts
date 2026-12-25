import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Listing, ListingDraft } from '@marketplace/entities/listing/model';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';

/** What is around a place. */
@Service()
export class PlacesStore extends KindStore<Listing, ListingDraft> {
  protected readonly domain = 'product/places';
  protected readonly loader = inject(ListingLoader);
  protected readonly repository = inject(ListingRepository);
}
