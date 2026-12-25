import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Listing, ListingDraft } from '@marketplace/entities/listing/model';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';

/** How something that takes time is coming along. */
@Service()
export class ProgressStore extends KindStore<Listing, ListingDraft> {
  protected readonly domain = 'product/progress';
  protected readonly loader = inject(ListingLoader);
  protected readonly repository = inject(ListingRepository);
}
