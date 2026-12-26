import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Listing, ListingDraft } from '@marketplace/entities/listing/model';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';

/** Looking and listening before buying. */
@Service()
export class SamplesStore extends KindStore<Listing, ListingDraft> {
  protected readonly domain = 'product/samples';
  protected readonly loader = inject(ListingLoader);
  protected readonly repository = inject(ListingRepository);
}
