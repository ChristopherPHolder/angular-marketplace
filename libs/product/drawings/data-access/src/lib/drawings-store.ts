import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Listing, ListingDraft } from '@marketplace/entities/listing/model';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';

/** Measurements and plans of a thing. */
@Service()
export class DrawingsStore extends KindStore<Listing, ListingDraft> {
  protected readonly domain = 'product/drawings';
  protected readonly loader = inject(ListingLoader);
  protected readonly repository = inject(ListingRepository);
}
