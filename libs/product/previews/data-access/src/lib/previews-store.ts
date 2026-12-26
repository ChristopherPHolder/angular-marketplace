import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Listing, ListingDraft } from '@marketplace/entities/listing/model';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';

/** Seeing something before it is there. */
@Service()
export class PreviewsStore extends KindStore<Listing, ListingDraft> {
  protected readonly domain = 'product/previews';
  protected readonly loader = inject(ListingLoader);
  protected readonly repository = inject(ListingRepository);
}
